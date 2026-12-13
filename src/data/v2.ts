import type { Locale } from '@/config';

/**
 * Copy for the /{lang}/v2 presentation page (noindex, shown in meetings).
 * French first; add a language by adding its key to COPY. A locale with no
 * entry falls back to French rather than 404-ing, so the route exists in all
 * ten languages from day one.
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
}

const fr: V2Copy = {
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
    cta: 'Essayer gratuitement',
    ctaSecondary: 'Parler à l’équipe',
  },
  pillars: [
    {
      title: 'Des données bien rangées',
      body: 'Des tableaux aussi simples qu’un tableur, avec de vraies bases de données dessous : liens entre tables, formulaires, calendriers, tableaux de bord.',
    },
    {
      title: 'Des process visibles',
      body: 'La carte de qui fait quoi, avec quel outil et où l’on ressaisit la même information, construite à partir de vos documents et corrigée par vous.',
    },
    {
      title: 'Des outils reliés',
      body: 'Vos outils actuels restent branchés : rien ne s’arrête le jour où vous commencez. Vos données sont aussi accessibles depuis votre assistant IA.',
    },
  ],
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
      title: 'Un agent qui prépare, vous qui décidez',
      body: 'Les tâches à règle simple passent en automatisation ; celles qui demandent de lire ou de rédiger vont à un agent.',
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
  tech: 'Chaque table est une vraie table PostgreSQL, interrogeable en SQL en lecture seule. Un serveur MCP et une API permettent de brancher vos propres outils et assistants.',
};

const COPY: Partial<Record<Locale, V2Copy>> = { fr };

export const v2 = (locale: Locale): V2Copy => COPY[locale] ?? fr;
