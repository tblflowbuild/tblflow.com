import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'Nouvelle présentation',
  banner: {
    text: 'Vous consultez la nouvelle présentation de TblFlow.',
    link: 'Voir la page actuelle',
  },
  meta: {
    title: 'TblFlow — données, process et outils au même endroit',
    description:
      'Nouvelle présentation de TblFlow : une base de données de type tableur, la carte de vos process et vos outils connectés, avec une IA qui propose et vous qui validez.',
  },
  hero: {
    title: 'Vos données, vos process et vos outils au même endroit. Une IA qui propose, vous qui validez.',
    subtitle:
      'TblFlow remplace l’empilement de tableurs, d’outils isolés et de ressaisies par un seul espace de travail : vous gardez la main, l’IA prépare le travail répétitif.',
    cta: 'Essayer gratuitement, sans carte',
    ctaSecondary: 'Tester la démo',
    trialNote: '14 jours d’essai gratuit, sans carte bancaire.',
    tourLabel: 'Aperçu du produit en cinq étapes',
  },
  headerCta: 'Essai 14 jours',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Créer un compte gratuit', pro: 'Essai 14 jours, sans carte', business: 'Choisir Équipe' },
  casesTitle: 'Quatre situations, du premier jour à l’automatisation',
  cases: [
    {
      label: 'Comprendre',
      title: 'Voir enfin comment l’entreprise fonctionne',
      body: 'Déposez vos procédures et reliez vos outils : TblFlow lit, indexe et dessine la carte de vos process.',
      points: [
        'Recherche dans vos documents internes',
        'Doublons de saisie repérés sur la carte',
        'Vous corrigez, ajoutez volumes et coûts',
      ],
    },
    {
      label: 'Construire',
      title: 'Une base métier prête depuis un besoin',
      body: 'Décrivez le besoin ou partez d’un modèle (suivi commercial, recrutement, projets) : tables, liens et vues sont créés.',
      points: [
        'Modèles de départ avec données d’exemple',
        'Import de vos fichiers CSV et Excel',
        'Vos règles métier intégrées',
      ],
    },
    {
      label: 'Automatiser',
      title: "Le devis accepté crée la commande, sans ressaisie",
      body: "Une règle suffit : quand un devis passe à Accepté, la commande est créée et le client prévenu. Ce qui demande de lire ou de rédiger va à un agent.",
      points: [
        'Aucune action sensible sans votre validation',
        'Journal de ce que l’agent a fait et pourquoi',
        'Notification à la fin des exécutions planifiées',
      ],
    },
    {
      label: 'Connecter',
      title: 'Vos outils, et votre assistant IA, sur les mêmes données',
      body: 'Des connecteurs pour vos outils courants, et un accès sécurisé depuis Claude pour interroger et mettre à jour vos tables.',
      points: [
        'Connecteurs en lecture, écritures protégées',
        'Accès par jeton, révocable à tout moment',
        'Vos données restent dans votre espace',
      ],
    },
  ],
  controlTitle: 'L’IA sous contrôle',
  control: [
    {
      title: 'Validation humaine',
      body: 'Un agent propose ; l’action n’a lieu qu’après votre accord, avec le détail exact de ce qui sera fait.',
    },
    {
      title: 'Traçabilité',
      body: 'Chaque exécution est journalisée : qui a demandé quoi, quelles données ont été lues.',
    },
    {
      title: 'Droits respectés',
      body: 'Un agent ne voit que ce que la personne qui le lance a le droit de voir.',
    },
  ],
  roadmap: {
    title: 'Ce qui arrive',
    note: 'Feuille de route, sans date : ces fonctions ne sont pas encore proposées à tous.',
    items: [
      'Messagerie d’équipe intégrée',
      'Pilotage d’équipe (agendas, objectifs, sprints)',
      'Réunions : comptes rendus et actions extraites',
      'Facturation électronique',
    ],
  },
  techTitle: 'Pour les équipes techniques',
  tech: 'Chaque table est une vraie table PostgreSQL, interrogeable en SQL en lecture seule. Un serveur MCP et une API permettent de brancher vos propres outils et assistants. L’application est construite avec NestJS et Next.js.',
  techShort: 'Chaque table est une vraie table PostgreSQL, interrogeable en SQL en lecture seule. Un serveur MCP et une API permettent de brancher vos propres outils et assistants.',
  viewTabs: { label: 'Choisir une vue', names: ['Grille', 'Kanban', 'Formulaire', 'Galerie', 'Calendrier', 'Gantt'] },
  replay: "Rejouer",
  mcp: {
    connector: "TblFlow connecté (MCP)",
    table: "Table · Commandes",
    prompt: "Quelles commandes sont en attente de validation ?",
    answer: "{{n}} commandes en attente de validation, {{total}} au total. Je les marque comme validées ? Rien n’est modifié sans votre accord.",
  },
  scenes: { agentTitle: "Agent « Relances »", autoConfirm: "Confirmer la commande au client" },
  result: {
    label: "Résultat",
    title: "Le temps rendu se voit sur la carte",
    body: "Chaque étape confiée à une automatisation ou à un agent fait monter la part couverte et le gain estimé, à partir de vos propres volumes et taux.",
  },
  views: {
    labels: ["Galerie", "Calendrier", "Gantt"],
    p: "Les mêmes données se lisent en grille, kanban, formulaire, galerie, calendrier ou Gantt.",
    alt: "Un tableau de factures, puis la même table en kanban, en formulaire, en galerie, en calendrier des échéances et en diagramme de Gantt.",
  },
  extra: {
    reassurance: 'Essai Essentiel de 14 jours sans carte bancaire. Le diagnostic d’un processus est gratuit.',
    audience: 'Pensé d’abord pour les PME, utile aussi aux TPE et aux ETI. Voir pour :',
    trust: {
      items: [
        'Hébergé à Vienne (Union européenne)',
        'Accord de traitement des données (DPA)',
        'Export standard PostgreSQL (pg_dump)',
        'Journal d’audit et permissions fines',
        'Auto-hébergement possible (Entreprise)',
      ],
      link: 'Voir la page Confiance',
      linksLabel: 'Par métier :',
    },
    tourTitle: 'La démarche en cinq étapes',
    modelChoice: 'Vous choisissez le modèle : l’IA de TblFlow, en crédits, ou votre propre clé chez le fournisseur que vous préférez.',
    keep: {
      title: 'Ce que vous gardez',
      items: [
        'La relation client, la négociation et les décisions',
        'Vos outils actuels, tant qu’ils vous servent',
        'Vos données, exportables au format PostgreSQL standard',
      ],
    },
    example: 'Exemple fictif : les montants de cet écran sont illustratifs, les vôtres se calculent avec vos volumes et vos taux.',
    proof: {
      title: 'Ce que TblFlow remplace',
      before: 'Aujourd’hui',
      after: 'Avec TblFlow',
      rows: [
        { before: 'Un tableur de suivi que chacun recopie', after: 'Une table unique, avec ses vues et ses droits' },
        { before: 'Des procédures éparpillées, rarement à jour', after: 'Des documents indexés et une carte des process' },
        { before: 'Des relances et des reports faits à la main', after: 'Des automatisations et des agents que vous validez' },
      ],
    },
    start: {
      title: 'Démarrer en quatre étapes',
      steps: [
        { title: 'Créez votre espace', body: 'Une adresse e-mail suffit, sans carte bancaire.' },
        { title: 'Décrivez ou importez', body: 'Un besoin en quelques phrases, un modèle, ou vos fichiers CSV et Excel.' },
        { title: 'Reliez vos outils', body: 'Branchez ceux que vous gardez, au rythme qui vous convient.' },
        { title: 'Confiez une première tâche', body: 'Une automatisation ou un agent, avec votre validation avant toute action sensible.' },
      ],
    },
    faq: [
      {
        question: 'Que se passe-t-il à la fin de l’essai ?',
        answer: 'Sans abonnement, l’espace revient au palier Gratuit. S’il dépasse les limites du Gratuit, il passe en lecture seule ciblée : la base la plus ancienne reste modifiable, et seul le propriétaire écrit.',
      },
      {
        question: 'Combien de temps faut-il pour démarrer ?',
        answer: 'Cela dépend de votre point de départ. Un modèle ou un import de fichier donne une base utilisable dès la première séance ; cartographier les process demande de réunir vos documents et de corriger la carte proposée.',
      },
    ],
    closing: {
      title: 'Voyez ce que cela donne sur votre activité',
      body: 'Essayez avec vos propres données, ou parlez-nous de votre besoin.',
    },
  },
};

export default copy;
