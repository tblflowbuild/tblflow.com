/**
 * Copy for the /{lang}/v2 presentation page (noindex, shown in meetings).
 * One file per language in this folder, registered in index.ts. Non-French
 * translations are to be reviewed by a native speaker.
 * Only what is open in production belongs in `cases` and `pillars`; anything
 * behind a switched-off flag goes in `roadmap`, without dates.
 */
export interface V2Copy {
  badge: string;
  banner: { text: string; link: string };
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string; cta: string; ctaSecondary: string };
  pillars: { title: string; body: string }[];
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

