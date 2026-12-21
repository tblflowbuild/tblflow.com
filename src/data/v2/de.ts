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
    cta: 'Kostenlos testen, ohne Karte',
    ctaSecondary: 'Demo testen',
    trialNote: '14 Tage kostenlos testen, ohne Kreditkarte.',
    tourLabel: 'Produktüberblick in fünf Schritten',
  },
  headerCta: '14 Tage testen',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Kostenloses Konto erstellen', pro: '14 Tage testen, ohne Karte', business: 'Team wählen' },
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
      title: "Das angenommene Angebot erzeugt den Auftrag, ohne Neuerfassung",
      body: "Eine Regel genügt: Sobald ein Angebot auf Angenommen wechselt, wird der Auftrag angelegt und der Kunde benachrichtigt. Was Lesen oder Formulieren erfordert, geht an einen Agenten.",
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
  tech: 'Jede Tabelle ist eine echte PostgreSQL-Tabelle, per SQL lesend abfragbar. Ein MCP-Server und eine API binden Ihre eigenen Tools und Assistenten an. Die Anwendung ist mit NestJS und Next.js entwickelt.',
  techShort: 'Jede Tabelle ist eine echte PostgreSQL-Tabelle, per SQL lesend abfragbar. Ein MCP-Server und eine API binden Ihre eigenen Tools und Assistenten an.',
  viewTabs: { label: 'Ansicht wählen', names: ['Raster', 'Kanban', 'Formular', 'Galerie', 'Kalender', 'Gantt'] },
  replay: "Erneut abspielen",
  mcp: {
    connector: "TblFlow verbunden (MCP)",
    table: "Tabelle · Aufträge",
    prompt: "Welche Aufträge warten auf Freigabe?",
    answer: "{{n}} Aufträge warten auf Freigabe, insgesamt {{total}}. Soll ich sie als freigegeben markieren? Ohne Ihre Zustimmung wird nichts geändert.",
  },
  scenes: { agentTitle: "Agent „Mahnungen“", autoConfirm: "Auftrag beim Kunden bestätigen" },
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
  extra: {
    reassurance: '14 Tage Essential testen, ohne Kreditkarte. Die Diagnose eines Prozesses ist kostenlos.',
    audience: 'In erster Linie für KMU konzipiert, auch für Kleinstunternehmen und größere Mittelständler nützlich. Ansehen für:',
    trust: {
      items: [
        'Gehostet in Wien (Europäische Union)',
        'Auftragsverarbeitungsvertrag (DPA)',
        'Standardexport in PostgreSQL (pg_dump)',
        'Audit-Protokoll und feingranulare Berechtigungen',
        'Selbsthosting möglich (Enterprise)',
      ],
      link: 'Zur Seite „Vertrauen“',
      linksLabel: 'Nach Rolle:',
    },
    tourTitle: 'Das Vorgehen in fünf Schritten',
    modelChoice: 'Sie wählen das Modell: die TblFlow-KI mit Credits oder Ihren eigenen Schlüssel beim Anbieter Ihrer Wahl.',
    keep: {
      title: 'Was Sie behalten',
      items: [
        'Die Kundenbeziehung, die Verhandlung und die Entscheidungen',
        'Ihre bisherigen Tools, solange sie Ihnen nützen',
        'Ihre Daten, exportierbar im Standardformat von PostgreSQL',
      ],
    },
    example: 'Fiktives Beispiel: Die Beträge auf diesem Bildschirm dienen der Veranschaulichung; Ihre werden mit Ihren Mengen und Sätzen berechnet.',
    proof: {
      title: 'Was TblFlow ersetzt',
      before: 'Heute',
      after: 'Mit TblFlow',
      rows: [
        { before: 'Eine Übersichtstabelle, die jeder für sich kopiert', after: 'Eine einzige Tabelle mit ihren Ansichten und Rechten' },
        { before: 'Verstreute, selten aktuelle Arbeitsanweisungen', after: 'Indexierte Dokumente und eine Prozesslandkarte' },
        { before: 'Von Hand erledigte Erinnerungen und Überträge', after: 'Automatisierungen und Agenten, die Sie freigeben' },
      ],
    },
    start: {
      title: 'In vier Schritten starten',
      steps: [
        { title: 'Erstellen Sie Ihren Arbeitsbereich', body: 'Eine E-Mail-Adresse genügt, ohne Kreditkarte.' },
        { title: 'Beschreiben oder importieren', body: 'Ein Bedarf in wenigen Sätzen, eine Vorlage oder Ihre CSV- und Excel-Dateien.' },
        { title: 'Verbinden Sie Ihre Tools', body: 'Schließen Sie die an, die Sie behalten, in Ihrem eigenen Tempo.' },
        { title: 'Übergeben Sie eine erste Aufgabe', body: 'Eine Automatisierung oder ein Agent, mit Ihrer Freigabe vor jeder sensiblen Aktion.' },
      ],
    },
    faq: [
      {
        question: 'Was passiert am Ende des Testzeitraums?',
        answer: 'Ohne Abonnement kehrt der Arbeitsbereich zum Kostenlos-Tarif zurück. Überschreitet er dessen Grenzen, wechselt er in einen gezielten Nur-Lese-Modus: Die älteste Datenbank bleibt bearbeitbar, und nur der Eigentümer kann schreiben.',
      },
      {
        question: 'Wie lange dauert der Einstieg?',
        answer: 'Das hängt von Ihrem Ausgangspunkt ab. Eine Vorlage oder ein Dateiimport liefert schon in der ersten Sitzung eine nutzbare Datenbank; um die Prozesse abzubilden, müssen Sie Ihre Dokumente zusammentragen und die vorgeschlagene Karte korrigieren.',
      },
    ],
    closing: {
      title: 'Sehen Sie, was das für Ihr Geschäft bedeutet',
      body: 'Testen Sie mit Ihren eigenen Daten oder schildern Sie uns Ihren Bedarf.',
    },
  },
};

export default copy;
