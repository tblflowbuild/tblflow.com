/**
 * Cookie-free A/B split of the /{lang}/v2 landing page. Switched off: it only
 * runs when the environment variable LP_AB_TEST is "on", which nothing sets.
 *
 * The variant comes from a hash of the visitor's address and user agent. The
 * hash is computed per request, never stored, never logged, never sent
 * anywhere: a stateless split, not an identifier. The same visitor keeps the
 * same variant for as long as their address and browser do not change.
 * Documented in docs/plans/lp-v2-test-ab.md (to validate against the privacy
 * policy before activation).
 */

const V2_PATH = /^\/(de|en|es|fr|it|ja|ru|tr|uk|zh)\/v2\/?$/;

/** @param {string} value @returns {Promise<'A' | 'B'>} */
export async function pickVariant(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return new Uint8Array(digest)[0] % 2 === 0 ? 'A' : 'B';
}

/** @param {URL} url @returns {string | null} path of the B page, or null when this URL is not a /v2 page. */
export function variantBPath(url) {
  const match = url.pathname.match(V2_PATH);
  return match ? `/${match[1]}/v2-b/` : null;
}

/**
 * Serves the B page for half of the visitors when the test is on. B pages do
 * not exist until they are built: any non-200 answer falls back to A.
 * @param {Request} request
 * @param {{ ASSETS: Fetcher, LP_AB_TEST?: string }} env
 * @returns {Promise<Response | null>} null = serve the page as usual (A, or test off)
 */
export async function serveVariantB(request, env) {
  if (env.LP_AB_TEST !== 'on') return null;
  const url = new URL(request.url);
  const bPath = variantBPath(url);
  if (!bPath) return null;
  const seed = `${request.headers.get('CF-Connecting-IP') ?? ''}|${request.headers.get('User-Agent') ?? ''}`;
  if ((await pickVariant(seed)) !== 'B') return null;
  const response = await env.ASSETS.fetch(new Request(new URL(bPath, url), request));
  return response.status === 200 ? response : null;
}
