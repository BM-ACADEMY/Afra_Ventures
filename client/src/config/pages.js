// Page registry: one list drives routing, pre-rendering, the sitemap and the
// draft guard. Plain data (no JSX) so build scripts can read it too.

export const INCLUDE_DRAFTS = import.meta.env.VITE_INCLUDE_DRAFTS === 'true';

// Public address of a page, with a trailing slash: '/about' → '/about/', '/' → '/'.
// The build writes one folder per page (dist/about/index.html). Hostinger (Apache)
// serves that at /about/ and 301-redirects /about → /about/, so canonical tags, the
// sitemap and breadcrumbs must use the slash form or Google reports "Redirect error".
export const publicPath = path => (path === '/' ? '/' : `${path.replace(/\/$/, '')}/`);

// Same, from a page file: 'about.html' → '/about/', 'index.html' → '/'.
export const urlPath = file => publicPath(file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`);

export const PAGES = [
  { path: '/', file: 'index.html', priority: 1.0 },
  { path: '/products', file: 'products.html', priority: 0.9 },
  { path: '/gymdesk', file: 'gymdesk.html', priority: 0.9 },
  { path: '/nera', file: 'nera.html', priority: 0.8 },
  { path: '/velai-vaaippu', file: 'velai-vaaippu.html', priority: 0.8 },
  { path: '/technology', file: 'technology.html', priority: 0.7 },
  { path: '/partners', file: 'partners.html', priority: 0.7 },
  { path: '/about', file: 'about.html', priority: 0.8 },
  { path: '/careers', file: 'careers.html', priority: 0.6 },
  { path: '/insights', file: 'insights.html', priority: 0.6 },
  { path: '/gym-membership-renewals', file: 'gym-membership-renewals.html', priority: 0.5 },
  { path: '/college-placement-software', file: 'college-placement-software.html', priority: 0.5 },
  { path: '/multi-brand-bookkeeping', file: 'multi-brand-bookkeeping.html', priority: 0.5 },
  { path: '/choosing-gym-management-software', file: 'choosing-gym-management-software.html', priority: 0.5 },
  { path: '/whatsapp-business-app-vs-api', file: 'whatsapp-business-app-vs-api.html', priority: 0.5 },
  { path: '/ambedkar-sudar-award', file: 'ambedkar-sudar-award.html', priority: 0.5 },
  { path: '/new-year-wishes-for-business-owners-2027', file: 'new-year-wishes-for-business-owners-2027.html', priority: 0.5 },
  { path: '/contact', file: 'contact.html', priority: 0.8 },
  { path: '/privacy', file: 'privacy.html', priority: 0.3 },
  { path: '/data-deletion', file: 'data-deletion.html', priority: 0.3 },
  { path: '/terms', file: 'terms.html', priority: 0.3 },
  { path: '/404', file: '404.html', noindex: true },
  // Inauguration invitation: own full-screen design (bare = no site header/footer),
  // reached by its link only, kept out of search results and the sitemap.
  { path: '/launch', file: 'launch.html', noindex: true, bare: true },
  { path: '/pilot', file: 'pilot.html', draft: true, noindex: true },
  { path: '/traction', file: 'traction.html', draft: true, noindex: true },
  { path: '/brands', file: 'brands.html', draft: true, noindex: true },
];

export const DRAFT_FILES = PAGES.filter(p => p.draft).map(p => p.file);

// Pages that are part of this build.
export const BUILD_PAGES = PAGES.filter(p => INCLUDE_DRAFTS || !p.draft);
