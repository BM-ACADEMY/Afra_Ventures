import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { PAGES, publicPath } from './config/pages.js';
import { routes } from './routes';
// Self-hosted fonts (replaces the Google Fonts @import in site.css).
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/noto-sans-tamil/500.css';
import '@fontsource/noto-sans-tamil/600.css';
// Inter: the Stripe-style theme (.theme-stripe) used on every page.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './styles/site.css';

// Old ".html" addresses (bookmarks, shared links, hosts without clean-URL
// rewrites) show the right pre-rendered page; switch the address bar to the
// clean URL before the router starts, so it matches that page and its canonical tag:
//   /about.html → /about/, /gymdesk.html#what-it-does → /gymdesk/#what-it-does, /index.html → /
// The same goes for a known page opened without its trailing slash: /about → /about/
const { pathname, search, hash } = window.location;
const bare = pathname === '/index.html' ? '/' : pathname.replace(/\.html$/, '');
const known = PAGES.some(p => p.path === bare && p.file !== '404.html');
const clean = known ? publicPath(bare) : bare;
if (clean !== pathname) window.history.replaceState(null, '', clean + search + hash);

// Pages loaded on demand (e.g. /launch): load the one for this address before
// React takes over its pre-rendered HTML, so the page is not rendered twice.
const lazyMatches = matchRoutes(routes, window.location)?.filter(m => m.route.lazy) ?? [];
await Promise.all(
  lazyMatches.map(async m => {
    Object.assign(m.route, { ...(await m.route.lazy()), lazy: undefined });
  }),
);

const router = createBrowserRouter(routes);
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Built pages arrive pre-rendered, so React hydrates the existing markup.
// In dev the root is empty and React renders from scratch.
const container = document.getElementById('root');
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
