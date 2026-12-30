import { serveVariantB } from './ab.js';

/**
 * Entry Worker in front of the static assets. Its job: one canonical host and one
 * canonical URL per page (`/index.html` and `/index.php` 301 to their folder).
 * `www.tblflow.com` answered 200 with the same pages as `tblflow.com`, a
 * duplicate Google had to sort out on its own; `_redirects` cannot match a
 * host, so the 301 lives here. Everything else goes to the assets binding,
 * which still applies `_headers`, `_redirects` and the 404 page.
 *
 * @type {ExportedHandler<{ ASSETS: Fetcher, LP_AB_TEST?: string }>}
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.tblflow.com') {
      url.hostname = 'tblflow.com';
      return Response.redirect(url.toString(), 301);
    }
    const index = url.pathname.match(/^(.*)\/index\.(?:html|php)$/);
    if (index) {
      url.pathname = index[1] || '/fr'; // bare root → /fr directly, no 301 + 302 chain
      return Response.redirect(url.toString(), 301);
    }
    // Landing-page A/B split: a no-op unless LP_AB_TEST is "on" (see ab.js).
    const variantB = await serveVariantB(request, env);
    if (variantB) return variantB;
    return env.ASSETS.fetch(request);
  },
};
