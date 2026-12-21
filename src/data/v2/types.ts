/**
 * Copy for the /{lang}/v2 presentation page (noindex, shown in meetings).
 * One file per language in this folder, registered in index.ts. Non-French
 * translations are to be reviewed by a native speaker.
 * Only what is open in production belongs in `cases`; anything
 * behind a switched-off flag goes in `roadmap`, without dates.
 */
/** Sections from the V1/V2 comparison. */
export interface V2Extra {
  /** Under the hero buttons: what the trial asks and gives. */
  reassurance: string;
  /** Who it is for; the links after it are the /for/{slug} audience pages. */
  audience: string;
  trust: { items: string[]; link: string };
  /** Heading of the five-step product tour. */
  tourTitle: string;
  modelChoice: string;
  keep: { title: string; items: string[] };
  example: string;
  proof: { title: string; before: string; after: string; rows: { before: string; after: string }[] };
  start: { title: string; steps: { title: string; body: string }[] };
  faq: { question: string; answer: string }[];
  closing: { title: string; body: string };
}

export interface V2Copy {
  extra: V2Extra;
  badge: string;
  banner: { text: string; link: string };
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string; cta: string; ctaSecondary: string };
  /** Pricing-grid buttons: free signup, 14-day Essential trial, Team checkout. */
  tierCta: { free: string; pro: string; business: string };
  casesTitle: string;
  cases: { label: string; title: string; body: string; points: string[] }[];
  controlTitle: string;
  control: { title: string; body: string }[];
  roadmap: { title: string; note: string; items: string[] };
  techTitle: string;
  tech: string;
  /** Label of the button that replays an animated scene. */
  replay: string;
  /** The "Connect" scene: an assistant reads the tables through MCP. `{{n}}` and `{{total}}` are filled in. */
  mcp: { connector: string; table: string; prompt: string; answer: string };
  /** Extra views of the product window's tables scene (gallery, calendar, Gantt) and its text. */
  views: { labels: [string, string, string]; p: string; alt: string };
  /** Heading next to the animated result scene (coverage and gain). */
  result: { label: string; title: string; body: string };
}

