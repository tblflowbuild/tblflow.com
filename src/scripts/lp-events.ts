/**
 * Per-variant measurement events of the /v2 landing page. They go through the
 * `gtag` that BaseHead seeds: until a visitor grants analytics consent, gtag
 * sends nothing identifying (Consent Mode), so no new tracker and no cookie.
 * The variant is read from the signup links (utm_content), set by signupUrl().
 * The source of truth for the test remains accounts created in the application.
 */
type Gtag = (...args: unknown[]) => void;

const CAMPAIGN = 'lp-v2';
const DEMO_PATH = /\/demo\/?$/;

const gtag = (): Gtag | undefined => (window as unknown as { gtag?: Gtag }).gtag;

function pageVariant(): string {
  const link = document.querySelector<HTMLAnchorElement>(`a[href*="utm_campaign=${CAMPAIGN}"]`);
  return (link && new URL(link.href).searchParams.get('utm_content')) || 'none';
}

function send(name: string, params: Record<string, string>): void {
  gtag()?.('event', name, { variant: pageVariant(), link_location: location.pathname, ...params });
}

document.addEventListener('click', (event) => {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!link) return;
  const url = new URL(link.href, location.href);
  if (url.searchParams.get('utm_campaign') === CAMPAIGN) {
    send('lp_signup_click', { plan: url.searchParams.get('plan') ?? 'free' });
  } else if (url.origin === location.origin && DEMO_PATH.test(url.pathname)) {
    send('lp_demo_click', {});
  }
});

/* First edit of the calculator only: one event per visit, not one per keystroke. */
document.querySelector('[data-calculator]')?.addEventListener('input', () => send('lp_calculator_use', {}), { once: true });

/* The pricing grid reaching the viewport, once. */
const pricing = document.getElementById('pricing');
if (pricing && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    send('lp_pricing_view', {});
    observer.disconnect();
  });
  observer.observe(pricing);
}
