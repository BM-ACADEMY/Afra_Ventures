// Build-time pre-rendering. Runs after `vite build --manifest` (see package.json):
//   npm run build  =  vite build --manifest && node scripts/prerender.js
//
// Loads the app's server entry (src/entry-server.jsx) through Vite in memory —
// no second SSR build, no dist-ssr/ folder — renders every page to HTML and
// writes one folder per page, so any static host serves /about without rewrites:
//   /       → dist/index.html
//   /about  → dist/about/index.html
//   /404    → dist/404.html   (stays at the root: hosts look for it there)
// Then writes dist/sitemap.xml and runs the build checks (scripts/check-build.js).
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { checkBuild, outFile } from './check-build.js';

// Public address with a trailing slash ('/about' → '/about/'); keep in step with src/config/pages.js.
const publicPath = p => (p === '/' ? '/' : `${p.replace(/\/$/, '')}/`);

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const mark of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(mark)) throw new Error(`index.html template is missing ${mark}`);
}

// Same mode as `vite build`, so .env.production applies (drafts off, form URLs).
const vite = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'warn',
});
const app = await vite.ssrLoadModule('/src/entry-server.jsx');
const { render, BUILD_PAGES, PAGES, SEO, SITE } = app;

// Imported images render as their source path (/src/assets/flowlines.webp) when
// loaded this way; swap each for the hashed file `vite build` wrote (/assets/…).
const manifestFile = path.join(dist, '.vite', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
const assets = Object.entries(manifest).filter(([src, e]) => src.startsWith('src/') && !e.isEntry);
const builtUrls = html =>
  assets.reduce((out, [src, e]) => out.replaceAll(`/${src}`, `/${e.file}`), html);

// Article pages carry a real modified date in their JSON-LD; the sitemap reuses it.
const modified = new Map();

try {
  for (const page of BUILD_PAGES) {
    const { html, head } = await render(page.file === '404.html' ? page.path : publicPath(page.path));
    const date = head.match(/"dateModified":"([^"]+)"/)?.[1];
    if (date) modified.set(page.path, date);
    // Function replacements, so "$" in page content is never treated as a pattern.
    let out = template
      .replace('<!--app-head-->', () => builtUrls(head))
      .replace('<!--app-html-->', () => builtUrls(html));
    // Bare pages (e.g. /launch) bring their own styles: ship the site stylesheet
    // switched off, so it never shows through; the page turns it back on on exit.
    if (page.bare) {
      out = out.replace(/<link rel="stylesheet"([^>]*href="\/assets\/[^"]+\.css")/g, '<link rel="stylesheet" media="not all"$1');
    }
    const target = path.join(dist, outFile(page.file));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, out);
  }
} finally {
  await vite.close();
}
// The manifest was only needed above; it is not part of the site.
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });

// sitemap.xml: live, indexable pages only (no drafts, no 404). <lastmod> only where
// the real date is known: stamping every page with the build date makes Google
// distrust the field and ignore it.
const urls = PAGES.filter(p => !p.draft && !p.noindex).map(
  p => `  <url>
    <loc>${SITE.url}${publicPath(p.path)}</loc>
${modified.has(p.path) ? `    <lastmod>${modified.get(p.path)}</lastmod>\n` : ''}    <priority>${p.priority.toFixed(1)}</priority>
  </url>`,
);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
);

// llms.txt: a plain-text map of the site for AI tools that read one. Built from the
// page registry and src/config/seo.js, so it always says what the pages say.
// Google Search ignores this file; it does not affect ranking there.
const LEGAL = ['privacy.html', 'data-deletion.html', 'terms.html'];
const live = PAGES.filter(p => !p.draft && !p.noindex);
const line = p =>
  `- [${SEO[p.file].title.replace(/ \| Afra Ventures$/, '')}](${SITE.url}${publicPath(p.path)}): ${SEO[p.file].description}`;
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# ${SITE.name}

> ${SITE.description}

- Legal name: ${SITE.legalName} (CIN ${SITE.cin})
- Address: ${SITE.address.street}, ${SITE.address.locality} (Pondicherry) ${SITE.address.postalCode}, India
- Contact: ${SITE.email}, ${SITE.phoneDisplay}

## Pages

${live.filter(p => !modified.has(p.path) && !LEGAL.includes(p.file)).map(line).join('\n')}

## Articles

${live.filter(p => modified.has(p.path)).map(line).join('\n')}

## Optional

${live.filter(p => LEGAL.includes(p.file)).map(line).join('\n')}
`,
);

const checks = checkBuild(app); // exits 1 with the problems listed if anything fails
const routes = BUILD_PAGES.filter(p => p.file !== '404.html').length;
console.log(
  `Pre-rendered ${routes} routes + 404.html, sitemap.xml (${urls.length} URLs) · ${checks}`,
);
