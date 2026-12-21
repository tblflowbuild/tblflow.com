/**
 * Single source of truth for site-wide constants.
 *
 * SITE_URL matters more than it looks: Astro uses it to emit absolute canonical
 * URLs, the sitemap, and RSS links. Getting it wrong ships a sitemap full of
 * localhost URLs, which is the fastest way to lose the SEO work below.
 */
export const SITE_URL = 'https://tblflow.com';

export const DEFAULT_LOCALE = 'fr' as const;
export const LOCALES = ['de', 'en', 'es', 'fr', 'it', 'ja', 'ru', 'tr', 'uk', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** BCP-47 tags for `hreflang` and `<html lang>` — not the same as our short keys. */
export const HREFLANG: Record<Locale, string> = {
  de: 'de',
  en: 'en',
  es: 'es',
  fr: 'fr-FR',
  it: 'it',
  ja: 'ja',
  ru: 'ru',
  tr: 'tr',
  uk: 'uk',
  zh: 'zh-Hans',
};

/** Language name, in that language — what the switcher shows, not what an
 * English speaker would call it. */
export const LOCALE_NAME: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  ja: '日本語',
  ru: 'Русский',
  tr: 'Türkçe',
  uk: 'Українська',
  zh: '中文',
};

/**
 * Flag emoji per locale. Deliberately a country flag standing in for a
 * language, which is an imperfect mapping (Chinese is not "Chinese-flag
 * language", Spanish is spoken well beyond Spain) — but it is the convention
 * every language switcher of this kind uses, and the alternative (no visual
 * marker at all) is worse for quick scanning in a dropdown.
 */
export const LOCALE_FLAG: Record<Locale, string> = {
  de: '🇩🇪',
  en: '🇬🇧',
  es: '🇪🇸',
  fr: '🇫🇷',
  it: '🇮🇹',
  ja: '🇯🇵',
  ru: '🇷🇺',
  tr: '🇹🇷',
  uk: '🇺🇦',
  zh: '🇨🇳',
};

export const APP_URL = 'https://app.tblflow.com';

/** 14-day Essential trial, no card: the app only opens it for this exact `plan` value (PRO_TRIAL_PLAN). */
export const SIGNUP_TRIAL_URL = `${APP_URL}/auth/signup?plan=pro-trial`;

/** Free account: the app's signup page with no `plan`, so no trial and no checkout. */
export const SIGNUP_FREE_URL = `${APP_URL}/auth/signup`;

/** Plans a signup link can target: 14-day trial, free account, Team checkout. */
export type SignupPlan = 'trial' | 'free' | 'business';
/** Landing-page variants of the (not yet running) A/B test. */
export type LandingVariant = 'A' | 'B';

const SIGNUP_PLAN_URL: Record<SignupPlan, string> = {
  trial: SIGNUP_TRIAL_URL,
  free: SIGNUP_FREE_URL,
  business: `${APP_URL}/auth/signup?plan=business`,
};

/**
 * Signup link of the /v2 landing page, with attribution parameters so the
 * application can tie an account to the page and variant that produced it
 * (utm_source=site, utm_medium=landing, utm_campaign=lp-v2, utm_content=A|B).
 * Used by /v2 only: /fr, /pricing and the other pages keep the plain constants.
 * The application keeping these parameters at account creation is to be
 * validated on the product side (see docs/plans/lp-v2-test-ab.md).
 */
export function signupUrl(plan: SignupPlan, variant?: LandingVariant): string {
  const url = new URL(SIGNUP_PLAN_URL[plan]);
  url.searchParams.set('utm_source', 'site');
  url.searchParams.set('utm_medium', 'landing');
  url.searchParams.set('utm_campaign', 'lp-v2');
  if (variant) url.searchParams.set('utm_content', variant);
  return url.toString();
}

/**
 * The contractual documents live with the application, in the other repo, and
 * are served from there. This site links to them and never restates them: it
 * used to carry its own 14-article CGVU, which is precisely the setup where
 * one copy gets amended and the other quietly does not.
 *
 * What stays here is what is genuinely about this site: the legal notice
 * (its publisher and its host) and the privacy/cookie policies covering
 * visitors and audience measurement.
 */
export const APP_LEGAL = {
  terms: `${APP_URL}/legal/terms`,
  privacy: `${APP_URL}/legal/privacy`,
  dpa: `${APP_URL}/legal/dpa`,
  notice: `${APP_URL}/legal/notice`,
} as const;

/** GA4 property. Never fetched until the visitor grants analytics consent —
 * see CookieConsent.astro. */
export const GA_MEASUREMENT_ID = 'G-H4VC2RJFZY';
export const GITHUB_URL = 'https://github.com/TomTomCoder/nSidr';
export const SUPPORT_EMAIL = 'support@tblflow.com';

/**
 * Organization identity, reused by the JSON-LD graph. Kept here rather than
 * inlined per-page so the `@id` values stay stable across pages — inconsistent
 * `@id`s make search engines treat each page's Organization as a distinct entity.
 */
export const ORG = {
  name: 'TblFlow',
  legalName: 'TblFlow',
  logo: `${SITE_URL}/images/tblflow-logo.svg`,
  email: 'contact@tblflow.com',
  sameAs: [GITHUB_URL],
} as const;


/**
 * Stripe bills every customer in EUR, whatever their language (decision of
 * 2026-11-08: euros everywhere). Only the formatting is locale-dependent —
 * symbol placement, separators — never the amount or the currency.
 */
export const currencyCode = (_locale: Locale): 'EUR' => 'EUR';

/**
 * `39 €` / `1 190 €` in French, `€39` / `€1,190` in English, and the right
 * thing in the other eight — decimal mark, thousands separator and symbol
 * placement all come from the locale.
 *
 * `narrowSymbol` keeps the plain "€" sign in every locale. `minimumFractionDigits: 0`
 * keeps whole amounts clean ("39 €", not "39,00 €") while still allowing the
 * two decimals a monthly equivalent needs.
 */
export function formatPrice(locale: Locale, amount: number): string {
  return new Intl.NumberFormat(HREFLANG[locale], {
    style: 'currency',
    currency: currencyCode(locale),
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * The per-month equivalent of an annual total, for the annual toggle.
 *
 * Prefixed with "≈" unless the division lands exactly on the cent: 1089 / 12
 * is exactly 90.75, but 319 / 12 is 26.5833…, and "26,58 €/mois" next to
 * "319 €/an" invites a multiplication that comes out at 318,96. The hedge is
 * conditional rather than blanket because marking the exact one as approximate
 * would be its own small lie.
 */
export function formatMonthlyEquivalent(locale: Locale, annualTotal: number): string {
  const exact = Number.isInteger((annualTotal * 100) / 12);
  return (exact ? '' : '≈ ') + formatPrice(locale, annualTotal / 12);
}
