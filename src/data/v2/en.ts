import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'New presentation',
  banner: { text: 'You are viewing the new TblFlow presentation.', link: 'See the current page' },
  meta: {
    title: 'TblFlow — data, processes and tools in one place',
    description:
      'A new presentation of TblFlow: a spreadsheet-style database, the map of your processes and your connected tools, with an AI that proposes and you who approve.',
  },
  hero: {
    title: 'Your data, processes and tools in one place. An AI that proposes, you who approve.',
    subtitle:
      'TblFlow replaces the pile of spreadsheets, isolated tools and re-keying with a single workspace: you stay in control, the AI prepares the repetitive work.',
    cta: '14-day trial, no card',
    ctaSecondary: 'Try the demo',
    trialNote: '14-day free trial, no credit card.',
    tourLabel: 'Product overview in five steps',
  },
  headerCta: '14-day trial',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Create a free account', pro: '14-day trial, no card', business: 'Choose Team' },
  casesTitle: 'Four situations, from day one to automation',
  cases: [
    {
      label: 'Understand',
      title: 'Finally see how the company works',
      body: 'Upload your procedures and connect your tools: TblFlow reads, indexes and draws the map of your processes.',
      points: ['Search across your internal documents', 'Duplicate data entry spotted on the map', 'You correct it and add volumes and costs'],
    },
    {
      label: 'Build',
      title: 'A business database, ready from a need',
      body: 'Describe the need or start from a template (sales tracking, recruitment, projects): tables, links and views are created.',
      points: ['Starter templates with sample data', 'Import your CSV and Excel files', 'Your business rules built in'],
    },
    {
      label: 'Automate',
      title: "An accepted quote creates the order, no re-entry",
      body: "One rule is enough: when a quote becomes Accepted, the order is created and the customer is notified. Anything that requires reading or writing goes to an agent.",
      points: ['No sensitive action without your approval', 'A log of what the agent did and why', 'Notification when scheduled runs finish'],
    },
    {
      label: 'Connect',
      title: 'Your tools and your AI assistant, on the same data',
      body: 'Connectors for your everyday tools, and secure access from Claude to query and update your tables.',
      points: ['Read-only connectors, protected writes', 'Token-based access, revocable at any time', 'Your data stays in your workspace'],
    },
  ],
  controlTitle: 'AI under control',
  control: [
    { title: 'Human approval', body: 'An agent proposes; the action only happens after you agree, with the exact detail of what will be done.' },
    { title: 'Traceability', body: 'Every run is logged: who asked for what, which data was read.' },
    { title: 'Permissions respected', body: 'An agent only sees what the person who launches it is allowed to see.' },
  ],
  roadmap: {
    title: 'What is coming',
    note: 'Roadmap, no dates: these features are not yet available to everyone.',
    items: ['Built-in team messaging', 'Team management (calendars, objectives, sprints)', 'Meetings: minutes and extracted actions', 'Electronic invoicing'],
  },
  techTitle: 'For technical teams',
  tech: 'Every table is a real PostgreSQL table, queryable in read-only SQL. An MCP server and an API let you plug in your own tools and assistants. The application is built with NestJS and Next.js.',
  techShort: 'Every table is a real PostgreSQL table, queryable in read-only SQL. An MCP server and an API let you plug in your own tools and assistants.',
  viewTabs: { label: 'Choose a view', names: ['Grid', 'Kanban', 'Form', 'Gallery', 'Calendar', 'Gantt'] },
  replay: "Replay",
  mcp: {
    connector: "TblFlow connected (MCP)",
    table: "Table · Orders",
    prompt: "Which orders are waiting for approval?",
    answer: "{{n}} orders waiting for approval, {{total}} in total. Shall I mark them as approved? Nothing is changed without your approval.",
  },
  scenes: { agentTitle: "“Reminders” agent", autoConfirm: "Confirm the order to the customer" },
  result: {
    label: "Result",
    title: "The time you get back shows on the map",
    body: "Every step handed to an automation or an agent raises the covered share and the estimated gain, based on your own volumes and rates.",
  },
  views: {
    labels: ["Gallery", "Calendar", "Gantt"],
    p: "The same data reads as a grid, kanban, form, gallery, calendar or Gantt chart.",
    alt: "An invoice table, then the same table as a kanban board, a form, a gallery, a calendar of due dates and a Gantt chart.",
  },
  extra: {
    reassurance: '14-day Essential trial, no credit card. The diagnosis of one process is free.',
    audience: 'Designed first for SMEs, useful for very small businesses and mid-sized companies too. See for:',
    trust: {
      items: [
        'Hosted in Vienna (European Union)',
        'Data processing agreement (DPA)',
        'Standard PostgreSQL export (pg_dump)',
        'Audit log and fine-grained permissions',
        'Self-hosting available (Enterprise)',
      ],
      link: 'See the Trust page',
      linksLabel: 'By role:',
    },
    tourTitle: 'The approach in five steps',
    modelChoice: 'You choose the model: TblFlow AI, on credits, or your own key with the provider you prefer.',
    keep: {
      title: 'What you keep',
      items: [
        'Customer relationships, negotiation and decisions',
        'Your current tools, as long as they serve you',
        'Your data, exportable in standard PostgreSQL format',
      ],
    },
    example: 'Fictitious example: the amounts on this screen are illustrative; yours are calculated from your volumes and rates.',
    proof: {
      title: 'What TblFlow replaces',
      before: 'Today',
      after: 'With TblFlow',
      rows: [
        { before: 'A tracking spreadsheet that everyone copies', after: 'A single table, with its views and permissions' },
        { before: 'Scattered procedures, rarely up to date', after: 'Indexed documents and a process map' },
        { before: 'Reminders and carry-overs done by hand', after: 'Automations and agents that you approve' },
      ],
    },
    start: {
      title: 'Get started in four steps',
      steps: [
        { title: 'Create your workspace', body: 'An email address is all it takes, no credit card.' },
        { title: 'Describe or import', body: 'A need in a few sentences, a template, or your CSV and Excel files.' },
        { title: 'Connect your tools', body: 'Plug in the ones you keep, at your own pace.' },
        { title: 'Hand over a first task', body: 'An automation or an agent, with your approval before any sensitive action.' },
      ],
    },
    faq: [
      {
        question: 'What happens at the end of the trial?',
        answer: 'Without a subscription, the workspace goes back to the Free plan. If it exceeds the Free limits, it moves to targeted read-only: the oldest database stays editable, and only the owner can write.',
      },
      {
        question: 'How long does it take to get started?',
        answer: 'It depends on where you start from. A template or a file import gives you a usable database in the very first session; mapping your processes means gathering your documents and correcting the proposed map.',
      },
    ],
    closing: {
      title: 'See what it looks like for your business',
      body: 'Try it with your own data, or tell us about your needs.',
    },
  },
};

export default copy;
