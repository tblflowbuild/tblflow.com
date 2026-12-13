import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'Neue Präsentation',
  banner: { text: 'Sie sehen die neue Präsentation von TblFlow.', link: 'Aktuelle Seite ansehen' },
  meta: {
    title: 'TblFlow — Daten, Prozesse und Tools an einem Ort',
    description:
      'Neue Präsentation von TblFlow: eine Datenbank im Tabellen-Stil, die Karte Ihrer Prozesse und Ihre verbundenen Tools – mit einer KI, die vorschlägt, und Ihnen, die freigeben.',
  },
  hero: {
    title: 'Ihre Daten, Prozesse und Tools an einem Ort. Eine KI, die vorschlägt – Sie geben frei.',
    subtitle:
      'TblFlow ersetzt den Stapel aus Tabellen, isolierten Tools und Mehrfacheingaben durch einen einzigen Arbeitsbereich: Sie behalten die Kontrolle, die KI übernimmt die wiederkehrende Arbeit.',
    cta: 'Kostenlos testen',
    ctaSecondary: 'Mit dem Team sprechen',
  },
  pillars: [
    {
      title: 'Gut geordnete Daten',
      body: 'Tabellen so einfach wie eine Tabellenkalkulation, mit echten Datenbanken darunter: Verknüpfungen, Formulare, Kalender, Dashboards.',
    },
    {
      title: 'Sichtbare Prozesse',
      body: 'Die Karte, wer was womit tut und wo dieselbe Information erneut erfasst wird – aus Ihren Dokumenten erstellt und von Ihnen korrigiert.',
    },
    {
      title: 'Verbundene Tools',
      body: 'Ihre bisherigen Tools bleiben angeschlossen: Am Starttag steht nichts still. Ihre Daten sind auch aus Ihrem KI-Assistenten erreichbar.',
    },
  ],
  casesTitle: 'Vier Situationen – vom ersten Tag bis zur Automatisierung',
  cases: [
    {
      label: 'Verstehen',
      title: 'Endlich sehen, wie das Unternehmen funktioniert',
      body: 'Laden Sie Ihre Abläufe hoch und verbinden Sie Ihre Tools: TblFlow liest, indexiert und zeichnet die Karte Ihrer Prozesse.',
      points: ['Suche in Ihren internen Dokumenten', 'Doppelte Eingaben auf der Karte erkannt', 'Sie korrigieren und ergänzen Mengen und Kosten'],
    },
    {
      label: 'Aufbauen',
      title: 'Eine Fachdatenbank, fertig aus einem Bedarf',
      body: 'Beschreiben Sie den Bedarf oder starten Sie mit einer Vorlage (Vertrieb, Recruiting, Projekte): Tabellen, Verknüpfungen und Ansichten entstehen.',
      points: ['Startvorlagen mit Beispieldaten', 'Import Ihrer CSV- und Excel-Dateien', 'Ihre Geschäftsregeln integriert'],
    },
    {
      label: 'Automatisieren',
      title: 'Ein Agent bereitet vor, Sie entscheiden',
      body: 'Aufgaben mit einfacher Regel werden Automatisierungen; was Lesen oder Formulieren erfordert, geht an einen Agenten.',
      points: ['Keine sensible Aktion ohne Ihre Freigabe', 'Protokoll, was der Agent getan hat und warum', 'Benachrichtigung nach geplanten Ausführungen'],
    },
    {
      label: 'Verbinden',
      title: 'Ihre Tools und Ihr KI-Assistent auf denselben Daten',
      body: 'Konnektoren für Ihre gängigen Tools und ein sicherer Zugriff aus Claude, um Ihre Tabellen abzufragen und zu aktualisieren.',
      points: ['Konnektoren lesend, Schreibzugriffe geschützt', 'Zugriff per Token, jederzeit widerrufbar', 'Ihre Daten bleiben in Ihrem Arbeitsbereich'],
    },
  ],
  controlTitle: 'KI unter Kontrolle',
  control: [
    { title: 'Menschliche Freigabe', body: 'Ein Agent schlägt vor; die Aktion erfolgt erst nach Ihrer Zustimmung, mit genauer Angabe dessen, was geschehen wird.' },
    { title: 'Nachvollziehbarkeit', body: 'Jede Ausführung wird protokolliert: wer was angefordert hat, welche Daten gelesen wurden.' },
    { title: 'Rechte werden respektiert', body: 'Ein Agent sieht nur, was die Person, die ihn startet, sehen darf.' },
  ],
  roadmap: {
    title: 'Was kommt',
    note: 'Roadmap ohne Termine: Diese Funktionen stehen noch nicht allen zur Verfügung.',
    items: ['Integrierte Team-Nachrichten', 'Teamsteuerung (Kalender, Ziele, Sprints)', 'Meetings: Protokolle und extrahierte Aufgaben', 'Elektronische Rechnungsstellung'],
  },
  techTitle: 'Für technische Teams',
  tech: 'Jede Tabelle ist eine echte PostgreSQL-Tabelle, per SQL lesend abfragbar. Ein MCP-Server und eine API binden Ihre eigenen Tools und Assistenten an.',
  replay: "Erneut abspielen",
  mcp: {
    connector: "TblFlow verbunden (MCP)",
    table: "Tabelle · Rechnungen",
    prompt: "Welche Rechnungen sind diesen Monat überfällig?",
    answer: "{{n}} überfällige Rechnungen, insgesamt {{total}}. Soll ich Mahnungen nach Ihrem Ablauf vorbereiten? Nichts geht ohne Ihre Freigabe raus.",
  },
  result: {
    label: "Ergebnis",
    title: "Die gewonnene Zeit wird auf der Karte sichtbar",
    body: "Jeder Schritt, den eine Automatisierung oder ein Agent übernimmt, erhöht den abgedeckten Anteil und den geschätzten Gewinn – auf Basis Ihrer eigenen Mengen und Sätze.",
  },
  views: {
    labels: ["Galerie", "Kalender", "Gantt"],
    p: "Dieselben Daten als Raster, Kanban, Formular, Galerie, Kalender oder Gantt-Diagramm.",
    alt: "Eine Rechnungstabelle, dann dieselbe Tabelle als Kanban, Formular, Galerie, Fälligkeitskalender und Gantt-Diagramm.",
  },
};

export default copy;
