import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'Nuova presentazione',
  banner: { text: 'Stai visualizzando la nuova presentazione di TblFlow.', link: 'Vedi la pagina attuale' },
  meta: {
    title: 'TblFlow — dati, processi e strumenti in un unico posto',
    description:
      'Nuova presentazione di TblFlow: un database in stile foglio di calcolo, la mappa dei tuoi processi e i tuoi strumenti collegati, con un’IA che propone e tu che convalidi.',
  },
  hero: {
    title: 'I tuoi dati, processi e strumenti in un unico posto. Un’IA che propone, tu che convalidi.',
    subtitle:
      'TblFlow sostituisce l’accumulo di fogli di calcolo, strumenti isolati e doppie immissioni con un unico spazio di lavoro: tu mantieni il controllo, l’IA prepara il lavoro ripetitivo.',
    cta: 'Prova di 14 giorni, senza carta',
    ctaSecondary: 'Prova la demo',
    trialNote: '14 giorni di prova gratuita, senza carta.',
    tourLabel: 'Panoramica del prodotto in cinque passaggi',
  },
  headerCta: 'Prova di 14 giorni',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Crea un account gratuito', pro: 'Prova di 14 giorni, senza carta', business: 'Scegli Team' },
  casesTitle: 'Quattro situazioni, dal primo giorno all’automazione',
  cases: [
    {
      label: 'Capire',
      title: 'Vedere finalmente come funziona l’azienda',
      body: 'Carica le tue procedure e collega i tuoi strumenti: TblFlow legge, indicizza e disegna la mappa dei tuoi processi.',
      points: ['Ricerca nei tuoi documenti interni', 'Doppie immissioni individuate sulla mappa', 'Tu correggi e aggiungi volumi e costi'],
    },
    {
      label: 'Costruire',
      title: 'Un database aziendale pronto a partire da un’esigenza',
      body: 'Descrivi l’esigenza o parti da un modello (vendite, selezione del personale, progetti): tabelle, collegamenti e viste vengono creati.',
      points: ['Modelli iniziali con dati di esempio', 'Importazione di file CSV ed Excel', 'Le tue regole di business integrate'],
    },
    {
      label: 'Automatizzare',
      title: "Il preventivo accettato crea l’ordine, senza doppia digitazione",
      body: "Basta una regola: quando un preventivo passa ad Accettato, l’ordine viene creato e il cliente avvisato. Ciò che richiede di leggere o scrivere va a un agente.",
      points: ['Nessuna azione sensibile senza la tua convalida', 'Registro di cosa ha fatto l’agente e perché', 'Notifica al termine delle esecuzioni pianificate'],
    },
    {
      label: 'Collegare',
      title: 'I tuoi strumenti e il tuo assistente IA sugli stessi dati',
      body: 'Connettori per i tuoi strumenti abituali e accesso sicuro da Claude per interrogare e aggiornare le tue tabelle.',
      points: ['Connettori in lettura, scritture protette', 'Accesso tramite token, revocabile in ogni momento', 'I tuoi dati restano nel tuo spazio'],
    },
  ],
  controlTitle: 'L’IA sotto controllo',
  control: [
    { title: 'Convalida umana', body: 'Un agente propone; l’azione avviene solo dopo il tuo consenso, con il dettaglio esatto di ciò che verrà fatto.' },
    { title: 'Tracciabilità', body: 'Ogni esecuzione è registrata: chi ha chiesto cosa, quali dati sono stati letti.' },
    { title: 'Permessi rispettati', body: 'Un agente vede solo ciò che la persona che lo avvia ha il diritto di vedere.' },
  ],
  roadmap: {
    title: 'Cosa sta arrivando',
    note: 'Roadmap, senza date: queste funzioni non sono ancora disponibili per tutti.',
    items: ['Messaggistica di team integrata', 'Gestione del team (agende, obiettivi, sprint)', 'Riunioni: verbali e azioni estratte', 'Fatturazione elettronica'],
  },
  techTitle: 'Per i team tecnici',
  tech: 'Ogni tabella è una vera tabella PostgreSQL, interrogabile in SQL in sola lettura. Un server MCP e un’API permettono di collegare i tuoi strumenti e assistenti. L’applicazione è costruita con NestJS e Next.js.',
  techShort: 'Ogni tabella è una vera tabella PostgreSQL, interrogabile in SQL in sola lettura. Un server MCP e un’API permettono di collegare i tuoi strumenti e assistenti.',
  viewTabs: { label: 'Scegli una vista', names: ['Griglia', 'Kanban', 'Modulo', 'Galleria', 'Calendario', 'Gantt'] },
  replay: "Riproduci",
  mcp: {
    connector: "TblFlow collegato (MCP)",
    table: "Tabella · Ordini",
    prompt: "Quali ordini sono in attesa di convalida?",
    answer: "{{n}} ordini in attesa di convalida, {{total}} in totale. Li segno come convalidati? Nulla viene modificato senza la vostra approvazione.",
  },
  scenes: { agentTitle: "Agente «Solleciti»", autoConfirm: "Confermare l’ordine al cliente" },
  result: {
    label: "Risultato",
    title: "Il tempo recuperato si vede sulla mappa",
    body: "Ogni passaggio affidato a un’automazione o a un agente fa salire la quota coperta e il guadagno stimato, a partire dai vostri volumi e tariffe.",
  },
  views: {
    labels: ["Galleria", "Calendario", "Gantt"],
    p: "Gli stessi dati si leggono in griglia, kanban, modulo, galleria, calendario o Gantt.",
    alt: "Una tabella di fatture, poi la stessa tabella in kanban, modulo, galleria, calendario delle scadenze e diagramma di Gantt.",
  },
  extra: {
    reassurance: 'Prova Essenziale di 14 giorni, senza carta. La diagnosi di un processo è gratuita.',
    audience: 'Pensato innanzitutto per le PMI, utile anche alle microimprese e alle aziende di medie dimensioni. Vedi per:',
    trust: {
      items: [
        'Ospitato a Vienna (Unione Europea)',
        'Accordo sul trattamento dei dati (DPA)',
        'Esportazione standard PostgreSQL (pg_dump)',
        'Registro di audit e permessi granulari',
        'Self-hosting possibile (Enterprise)',
      ],
      link: 'Vedi la pagina Fiducia',
      linksLabel: 'Per ruolo:',
    },
    tourTitle: 'Il percorso in cinque passi',
    modelChoice: 'Scegli il modello: l’IA di TblFlow, a crediti, oppure la tua chiave presso il fornitore che preferisci.',
    keep: {
      title: 'Ciò che mantieni',
      items: [
        'Il rapporto con i clienti, la trattativa e le decisioni',
        'I tuoi strumenti attuali, finché ti servono',
        'I tuoi dati, esportabili nel formato PostgreSQL standard',
      ],
    },
    example: 'Esempio fittizio: gli importi di questa schermata sono illustrativi; i tuoi si calcolano con i tuoi volumi e le tue tariffe.',
    proof: {
      title: 'Ciò che TblFlow sostituisce',
      before: 'Oggi',
      after: 'Con TblFlow',
      rows: [
        { before: 'Un foglio di monitoraggio che ognuno ricopia', after: 'Una tabella unica, con le sue viste e i suoi permessi' },
        { before: 'Procedure sparse, raramente aggiornate', after: 'Documenti indicizzati e una mappa dei processi' },
        { before: 'Solleciti e rinvii fatti a mano', after: 'Automazioni e agenti che tu convalidi' },
      ],
    },
    start: {
      title: 'Iniziare in quattro passi',
      steps: [
        { title: 'Crea il tuo spazio', body: 'Basta un indirizzo e-mail, senza carta.' },
        { title: 'Descrivi o importa', body: 'Un’esigenza in poche frasi, un modello, oppure i tuoi file CSV ed Excel.' },
        { title: 'Collega i tuoi strumenti', body: 'Collega quelli che mantieni, al ritmo che preferisci.' },
        { title: 'Affida un primo compito', body: 'Un’automazione o un agente, con la tua convalida prima di ogni azione sensibile.' },
      ],
    },
    faq: [
      {
        question: 'Cosa succede alla fine della prova?',
        answer: 'Senza abbonamento, lo spazio torna al piano Gratuito. Se supera i limiti del Gratuito, passa alla sola lettura mirata: la base più vecchia resta modificabile, e solo il proprietario scrive.',
      },
      {
        question: 'Quanto tempo serve per iniziare?',
        answer: 'Dipende dal punto di partenza. Un modello o l’importazione di un file dà una base utilizzabile già alla prima sessione; mappare i processi richiede di raccogliere i documenti e correggere la mappa proposta.',
      },
    ],
    closing: {
      title: 'Guarda che cosa cambia per la tua attività',
      body: 'Prova con i tuoi dati, oppure raccontaci la tua esigenza.',
    },
  },
};

export default copy;
