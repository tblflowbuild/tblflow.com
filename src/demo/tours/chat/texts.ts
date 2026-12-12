import type { Locale } from '@/config';
import { OTHER_LOCALES } from './locales';

/** Words of the AI chat tour. Placeholders: `{n}`, `{table}`, `{client}`, `{amount}`, `{date}`; `**x**` is bold. */
export interface ChatTexts {
  /** Panel header (the app's own labels). */
  title: string;
  newChat: string;
  history: string;
  settings: string;
  close: string;
  /** Button that brings the closed panel back. */
  reopen: string;
  assistant: string;
  tagline: string;
  placeholder: string;
  model: string;
  mode: string;
  attach: string;
  webSearch: string;
  voice: string;
  send: string;
  /** Accessible name of the conversation. */
  conversation: string;
  /** The four rounded chips, then the six outlined suggestions. */
  chips: { summarize: string; createTable: string; findData: string; reflect: string };
  suggestions: readonly string[];
  /** The two scripted messages: they must match what the visitor can click. */
  prompts: { createTable: string; late: string };
  /** Guide bubbles, one per step. */
  hints: { createTable: string; send: string; late: string; see: string };
  thinking: { createTable: string; late: string; other: string };
  tools: { createTable: string; addFields: string; addRecords: string; readRecords: string; success: string; records: string };
  /** The Suppliers table the assistant creates: 5 rows of [name, contact]. */
  suppliers: {
    name: string;
    columns: { name: string; contact: string; delay: string; rating: string };
    rows: readonly (readonly [string, string])[];
  };
  replies: {
    createTable: string;
    lateIntro: string;
    lateColumns: { client: string; amount: string; due: string };
    lateOutro: string;
    other: string;
  };
  seeLate: string;
  /** Footer of the grid: `{n}` records. */
  records: string;
  simulated: string;
  end: { title: string; text: string };
}

const fr: ChatTexts = {
  title: 'Nouveau Chat',
  newChat: 'Nouvelle conversation',
  history: 'Historique',
  settings: 'Réglages',
  close: 'Fermer',
  reopen: 'Ouvrir le chat',
  assistant: 'Assistant IA',
  tagline: 'Interrogez, créez et générez',
  placeholder: 'Construisez un CRM : entreprises, contacts, opportunités…',
  model: 'Au choix de l’IA',
  mode: 'Normal',
  attach: 'Joindre des fichiers',
  webSearch: 'Recherche web',
  voice: 'Saisie vocale',
  send: 'Envoyer le message',
  conversation: 'Conversation avec l’assistant',
  chips: { summarize: 'Résumer cette base', createTable: 'Créer une table', findData: 'Trouver mes données', reflect: 'Réflexion' },
  suggestions: [
    'Créer un CRM pour moi',
    'Ajouter un champ IA pour analyser chaque client',
    'Créer un rapport d’analyse de données',
    'M’envoyer un e-mail lors de la création d’un enregistrement',
    'Synchroniser les mises à jour de statut avec Slack',
    'Créer un tableau de bord à partir de cette table',
  ],
  prompts: {
    createTable: 'Crée une table Fournisseurs avec le contact, le délai moyen et une note',
    late: 'Quel client a le plus de commandes en retard ?',
  },
  hints: {
    createTable: 'Cliquez sur « Créer une table »',
    send: 'Envoyez le message',
    late: 'Interrogez maintenant vos données',
    see: 'Affichez les commandes concernées',
  },
  thinking: {
    createTable: 'Je prépare la table Fournisseurs et ses champs…',
    late: 'Je regarde les commandes dont le statut est En retard…',
    other: 'Je réfléchis à votre demande…',
  },
  tools: {
    createTable: 'Création de la table',
    addFields: 'Ajout des champs',
    addRecords: 'Ajout de {n} enregistrements',
    readRecords: 'Lecture des enregistrements de la table {table}',
    success: 'Succès',
    records: '{n} enregistrements',
  },
  suppliers: {
    name: 'Fournisseurs',
    columns: { name: 'Fournisseur', contact: 'Contact', delay: 'Délai moyen (jours)', rating: 'Note' },
    rows: [
      ['Verrerie des Vosges', 'Sophie Aubry'],
      ['Laiton & Fils', 'Marc Delorme'],
      ['Câblerie Moreau', 'Nadia Perrin'],
      ['Atelier du Bois Blanc', 'Julien Clerc'],
      ['Éclairage Distribution', 'Lucie Fabre'],
    ],
  },
  replies: {
    createTable: 'La table **{table}** est prête : 5 fournisseurs d’exemple, avec leur contact, leur délai moyen de livraison et une note sur 5. Elle s’affiche à gauche.',
    lateIntro: 'Aucun client n’a plus d’une commande en retard. Deux commandes sont concernées, chacune d’un client différent :',
    lateColumns: { client: 'Client', amount: 'Montant', due: 'Échéance' },
    lateOutro: 'La plus ancienne est celle de **{client}** : {amount}, attendue le {date}.',
    other: 'Dans cette démo, je réponds à deux questions d’exemple. Essayez les suggestions, ou créez votre compte pour m’interroger sur vos propres données.',
  },
  seeLate: 'Voir les {n} commandes',
  records: '{n} enregistrements',
  simulated: 'Réponses simulées pour la démo',
  end: {
    title: 'Demandez, l’IA construit et répond',
    text: 'Dans TblFlow, l’assistant crée vos tables et répond sur vos vraies données, en quelques secondes.',
  },
};

export const TEXTS: Record<Locale, ChatTexts> = { fr, ...OTHER_LOCALES };
