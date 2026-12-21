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
  /**
   * Trust band. `items` are the five one-line points (Vienna hosting, DPA,
   * pg_dump export, audit log, self-hosting); `linksLabel` introduces the
   * audience links shown on their own discreet line under it.
   */
  trust: { items: string[]; link: string; linksLabel: string };
  /**
   * Slot for a real customer case, rendered by ProofSlot.astro. Leave it
   * undefined until there is a real, approved case: nothing is shown.
   */
  proofCase?: { quote: string; attribution: string; result?: string };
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
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
    /** Microcopy under the hero buttons about the 14-day trial without a card. */
    trialNote: string;
    /** Accessible name (screen readers) of the five-step carousel placed in the hero. */
    tourLabel: string;
  };
  /** Short header button label (the full `hero.cta` is too long for a 1280 px nav). */
  headerCta: string;
  /** Pricing-grid buttons: free signup, 14-day Essential trial, Team checkout. */
  tierCta: { free: string; pro: string; business: string };
  casesTitle: string;
  cases: { label: string; title: string; body: string; points: string[] }[];
  controlTitle: string;
  control: { title: string; body: string }[];
  roadmap: { title: string; note: string; items: string[] };
  techTitle: string;
  tech: string;
  /** Replacement of `tech` for the "For technical teams" section: no framework names. */
  techShort: string;
  /**
   * Tabs of the tour's tables scene (agent A owns the behaviour): `label` names
   * the tab group, `names` lists the six views in order: grid, kanban, form,
   * gallery, calendar, Gantt.
   */
  viewTabs: { label: string; names: [string, string, string, string, string, string] };
  /*
   * Footer links "For technical teams" and "Roadmap" need no new keys: reuse
   * ui.ts `nav.docs` (docs page) and `footer.nav.changelog` (changelog page).
   */
  /** Label of the button that replays an animated scene. */
  replay: string;
  /** The "Connect" scene: an assistant reads the tables through MCP. `{{n}}` and `{{total}}` are filled in. */
  mcp: { connector: string; table: string; prompt: string; answer: string };
  /** Extra views of the product window's tables scene (gallery, calendar, Gantt) and its text. */
  views: { labels: [string, string, string]; p: string; alt: string };
  /** Texts of the /v2 variants of the home scenes: the agent's name (invoice reminders) and the order confirmation step of the workflow. */
  scenes: { agentTitle: string; autoConfirm: string };
  /** Heading next to the animated result scene (coverage and gain). */
  result: { label: string; title: string; body: string };
}

