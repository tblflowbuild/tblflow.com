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
    cta: 'Prova gratis',
    ctaSecondary: 'Parla con il team',
  },
  pillars: [
    {
      title: 'Dati ben ordinati',
      body: 'Tabelle semplici come un foglio di calcolo, con veri database sotto: collegamenti tra tabelle, moduli, calendari, dashboard.',
    },
    {
      title: 'Processi visibili',
      body: 'La mappa di chi fa cosa, con quale strumento e dove si reinserisce la stessa informazione, costruita dai tuoi documenti e corretta da te.',
    },
    {
      title: 'Strumenti collegati',
      body: 'I tuoi strumenti attuali restano collegati: nulla si ferma il giorno in cui inizi. I tuoi dati sono accessibili anche dal tuo assistente IA.',
    },
  ],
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
      title: 'Un agente prepara, tu decidi',
      body: 'I compiti con regola semplice diventano automazioni; quelli che richiedono di leggere o scrivere vanno a un agente.',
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
  tech: 'Ogni tabella è una vera tabella PostgreSQL, interrogabile in SQL in sola lettura. Un server MCP e un’API permettono di collegare i tuoi strumenti e assistenti.',
  replay: "Riproduci",
  mcp: {
    connector: "TblFlow collegato (MCP)",
    table: "Tabella · Fatture",
    prompt: "Quali fatture sono scadute questo mese?",
    answer: "{{n}} fatture scadute, {{total}} in totale. Preparo i solleciti secondo la vostra procedura? Nulla parte senza la vostra approvazione.",
  },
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
};

export default copy;
