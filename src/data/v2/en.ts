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
    cta: 'Try it free',
    ctaSecondary: 'Talk to the team',
  },
  pillars: [
    {
      title: 'Well-organised data',
      body: 'Tables as simple as a spreadsheet, with real databases underneath: links between tables, forms, calendars, dashboards.',
    },
    {
      title: 'Visible processes',
      body: 'A map of who does what, with which tool, and where the same information is re-entered — built from your documents and corrected by you.',
    },
    {
      title: 'Connected tools',
      body: 'Your current tools stay plugged in: nothing stops the day you start. Your data is also reachable from your AI assistant.',
    },
  ],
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
      title: 'An agent that prepares, you who decide',
      body: 'Tasks with a simple rule become automations; those that require reading or writing go to an agent.',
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
  tech: 'Every table is a real PostgreSQL table, queryable in read-only SQL. An MCP server and an API let you plug in your own tools and assistants.',
  replay: "Replay",
  mcp: {
    connector: "TblFlow connected (MCP)",
    table: "Table · Invoices",
    prompt: "Which invoices are overdue this month?",
    answer: "{{n}} overdue invoices, {{total}} in total. Shall I prepare reminders following your procedure? Nothing goes out without your approval.",
  },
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
};

export default copy;
