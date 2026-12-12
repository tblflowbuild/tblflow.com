# Plan : page Démo interactive (/demo)

Statut : **à valider par Tommy** — aucun code n'est écrit avant validation.
Date : 2026-12-12. Branche : `claude/page-demo-fd1ce3`.

## 1. Ce que voit le visiteur

`/{lang}/demo` : un titre court, une phrase, puis une **fenêtre d'application** arrondie
(trois pastilles, barre d'adresse `app.tblflow.com`). À l'ouverture, la fenêtre montre le
squelette de chargement de l'app (en HTML statique, affiché tout de suite), puis l'interface
de TblFlow une fois le module de démo chargé. Au-dessus de la fenêtre, quatre onglets :
**Base · Chat IA · Agents · Cartographie**. Chaque parcours guide par une bulle « Cliquez ici »
posée sur l'élément suivant ; le visiteur peut aussi cliquer librement. Chaque parcours se
termine par un encart **« Essayer gratuitement »** vers `SIGNUP_TRIAL_URL` du site
(`app.tblflow.com/auth/signup?plan=pro-trial`, essai 14 jours sans carte), avec
`utm_source=site&utm_medium=demo&utm_content=<parcours>`.

Sur l'**accueil** : un aperçu réduit, statique (image HTML/CSS de la fenêtre, zéro JS), avec un
bouton « Tester la démo » vers `/demo`. Il se place juste après la section Journey.

Références visuelles (captures de app.tblflow.com prises le 12/12, compte de démo) :
`side-session-notes/.../demo-interactive-ref/01-base-liste-chat.jpg`, `02-gantt.jpg`,
`03-grille.jpg` ; cartographie : `carto-process-captures/*.jpg`.

## 2. Architecture

| Sujet | Choix | Pourquoi |
|---|---|---|
| Rendu | **Îlot React** dans Astro (`@astrojs/react`, React 18.3.1 comme l'app), `client:only="react"` sur `/demo` uniquement | Les composants shadcn de l'app sont en React : on les reprend tels quels au lieu de les réécrire |
| Accueil | Aperçu **statique** (Astro + `app-ui.css` existant), aucun JS ajouté | Ne pas alourdir l'accueil |
| Styles | Tailwind 4 du site + tokens shadcn de l'app copiés dans `src/demo/theme.css` (`:root` et `.dark` → sélecteurs clair/sombre du site), appliqués sous `.tf-demo` | Mêmes couleurs, rayons, ombres que l'app ; les noms `primary`, `border`… ne sont pas utilisés par le site, pas de collision |
| Police | Inter (sans) et JetBrains Mono (grille), auto-hébergées comme l'app | La grille de l'app est en mono |
| Grille | Reproduction **DOM** de la grille, valeurs tirées de `packages/sdk/.../gridTheme.ts` (hauteurs, couleurs de puces, bordures) | La grille de l'app est un `<canvas>` lié au SDK : trop lourd et inembarquable |
| Données | Fichiers TS statiques, fictifs, par langue ; état en mémoire (useReducer), remis à zéro au changement d'onglet | Aucun backend, aucun appel réseau, rien de stocké |
| Scénarios | Petit moteur : liste d'étapes `{cible, bulle, action}` ; la bulle pointe la cible, le clic fait avancer | Un seul moteur pour les 4 parcours |
| Mouvement | Frappe progressive des réponses IA, apparition des lignes ; tout est instantané sous `prefers-reduced-motion` | Accessibilité |
| Clavier | Tout est `button`/onglets Radix, focus visible, `Échap` ferme les panneaux, ordre de tabulation naturel | Accessibilité de base |
| Sans JS | Le squelette + un texte « Activez JavaScript… » + le CTA | Dégradation propre |
| CSP | Le script d'îlot d'Astro est inline : son hash s'ajoute à `public/_headers`, contrôlé par `npm run check:csp` | La CSP n'a pas `unsafe-inline` |
| SEO | `/demo` indexable, texte réel au-dessus de la fenêtre, hreflang 10 langues, sitemap auto, `check:meta` | Comme les autres pages |

Poids visé sur `/demo` : ≤ 110 Ko gzip de JS (React ~45, Radix ~25, démo ~40), chargé
après le HTML ; `/` inchangé. Mesure Lighthouse avant/après dans chaque PR.

## 3. Briques reprises de l'app, copie et maintenance

Source : monorepo `TblFlow` (lecture seule), commit noté à chaque copie.

| Brique | Source dans le monorepo | Usage dans la démo |
|---|---|---|
| Tokens couleurs, rayon | `packages/ui-lib/src/shadcn/global.shadcn.css` | `src/demo/theme.css` |
| `cn()` | `packages/ui-lib/src/shadcn/utils.ts` | partout |
| button, badge, tabs, tooltip, dropdown-menu, sheet, skeleton, input, textarea, switch, avatar, separator, scroll-area | `packages/ui-lib/src/shadcn/ui/*.tsx` | barres d'outils, fiche, chat, approbation |
| Icônes | `lucide-react@0.400.0` (même version) + quelques icônes maison copiées de `packages/icons/src/components` (agent, action IA, logo) | toutes les vues |
| Thème grille | `packages/sdk/src/components/grid/configs/gridTheme.ts` | valeurs de la grille DOM |
| Libellés | `packages/common-i18n` (10 langues), comme `src/data/appUi.ts` le fait déjà | textes d'interface identiques à l'app |

Les écrans (barre du haut, sidebar, barre de vues, grille, fiche, panneau chat, éditeur
d'automatisation, carte) sont **composés** avec ces briques en suivant les captures, sans
reprendre les gros composants de l'app (ChatPanel, ExpandRecord… dépendent de l'API et du store).

**Copie et maintenance** : `scripts/sync-app-ui.mjs` (lancé à la main, `npm run sync:app-ui
-- <chemin du monorepo>`) copie la liste figée `src/demo/ui/SOURCES.json` (fichier source →
fichier cible), réécrit les imports, ajoute un en-tête « copié de … @<commit> » et met à jour
le commit dans le manifeste. Relancé quand l'UI de l'app change ; le diff Git montre l'écart.
La CI n'a pas accès au monorepo : pas de contrôle de dérive en CI, c'est assumé.

## 4. Script des parcours (FR ; les 9 autres langues suivent le même déroulé)

Données fictives : **« Atelier Mirabelle »**, fabricant de luminaires à Nancy (12 personnes).
Aucune donnée réelle.

**A. Base — grille, vues, fiche**
1. Squelette → base « Atelier Mirabelle », table **Commandes** (8 lignes : client, montant,
   statut en puce colorée, échéance, responsable).
2. Bulle sur la barre de vues : « Changez de vue » → **Kanban** par statut ; le visiteur peut
   glisser une carte (ou la déplacer au clavier), le statut change dans la grille.
3. Retour **Grille**, bulle sur « Filtrer » → filtre « Statut = En retard » appliqué (2 lignes).
4. Bulle sur une ligne : « Ouvrez la fiche » → panneau latéral (champs, lien vers le client,
   historique : « Statut modifié par Claire, il y a 2 h »).
5. Fin : encart « Votre base, avec vos données, en 2 minutes » + Essayer gratuitement.

**B. Chat IA — créer une table, répondre sur les données**
1. Panneau « Nouveau Chat » ouvert à droite, suggestions identiques à l'app.
2. Clic sur la suggestion « Créer une table » → message pré-rempli « Crée une table
   Fournisseurs avec contact, délai moyen et note ».
3. Réponse scriptée : étapes visibles (réflexion → création des champs), puis la table
   **Fournisseurs** apparaît dans la sidebar et s'ouvre, 5 lignes remplies.
4. Suggestion suivante : « Quel client a le plus de commandes en retard ? » → réponse
   courte avec un mini-tableau et le lien vers les lignes concernées (filtre appliqué).
5. Fin : encart + Essayer gratuitement. Mention discrète « Réponses simulées pour la démo ».

**C. Agents et automatisations, avec approbation**
1. Écran Automatisations : « Relance des commandes en retard » (déclencheur : statut passe à
   En retard → action : agent rédige un e-mail → **approbation requise** → envoi).
2. Bouton « Tester » → exécution pas à pas (chaque nœud passe au vert).
3. L'agent s'arrête sur **Approbation** : carte avec le brouillon d'e-mail, boutons
   **Approuver** / **Modifier** / **Refuser**.
4. Approuver → nœud « Envoi » vert, journal d'exécution ; Refuser → l'exécution s'arrête
   proprement, journal à jour. Rien n'est envoyé (texte explicite).
5. Fin : encart « Vos agents agissent, vous gardez la main » + Essayer gratuitement.

**D. Cartographie des processus**
1. Carte du processus « De la commande à la livraison » : 6 étapes, couleurs personne /
   automatisation / agent (mêmes codes que l'app et que `ProcessMapViz`).
2. Lentilles en onglets : **Qui fait quoi**, **Coûts**, **Ruptures** ; chaque clic recolore la carte.
3. Clic sur une étape → fiche d'étape : responsable, outils, coût mensuel, recommandation
   (« Automatiser la saisie : 6 h/mois gagnées »).
4. Fin : encart + Essayer gratuitement.

## 5. Contenu et langues

- Textes de page et de parcours : `src/data/demo.ts` (`Record<Locale, …>`, comme `heroTour.ts`).
- Données fictives localisées (noms, villes, montants via `formatPrice`) : `src/data/demoData.ts`.
- Libellés d'interface : repris des fichiers i18n de l'app, pas retraduits.
- Typo FR contrôlée par `check:typo-fr`. Aucun nom de produit tiers dans le code, les textes,
  les commentaires ni les noms de fichiers.

## 6. Découpage en PR (≤ 800 lignes écrites chacune ; les fichiers copiés de l'app sont
signalés à part dans la description)

| PR | Contenu | Captures jointes |
|---|---|---|
| 1. Socle | `@astrojs/react`, `theme.css`, briques copiées + `sync-app-ui.mjs`, fenêtre + squelette, coquille de l'app (barre du haut, sidebar), page `/demo` en 10 langues (titre, texte, CTA), hash CSP, moteur d'étapes | page en 10 langues, clair/sombre |
| 2. Parcours Base | grille, kanban, filtre, fiche ; données et textes FR + 9 langues | parcours × 10 langues |
| 3. Parcours Chat IA | panneau chat, réponses scriptées, création de table | idem |
| 4. Parcours Agents | éditeur d'automatisation, exécution, approbation | idem |
| 5. Parcours Cartographie | carte, lentilles, fiche d'étape | idem |
| 6. Accueil et liens | aperçu statique sur l'accueil, lien « Démo » dans l'en-tête et le pied de page, Lighthouse avant/après | accueil 10 langues, mobile |

Si les traductions font dépasser 800 lignes, une PR est scindée en « FR + EN » puis
« 8 autres langues ». Chaque PR : `npm run build`, `check:csp`, `check:meta`, `check:typo-fr`,
`astro check`, parcours testé au clavier et avec mouvement réduit, captures 1300 px et 390 px.

## 7. Risques

- **Tailwind 3 → 4** : les classes shadcn copiées viennent de Tailwind 3 ; quelques noms ont
  changé (`shadow-sm`, `ring`, `outline-none`). Le script de synchro applique la table de
  correspondance officielle ; contrôle visuel contre les captures.
- **Mobile** : la fenêtre passe en vue simplifiée sous 768 px (grille défilante, chat en plein
  écran), sans chercher à reproduire tout le bureau.
- **Dérive** : l'app évolue vite ; la synchro est manuelle, à relancer avant chaque grosse
  modification de la démo.
