# État du projet

## [2026-11-29] Fond 3D animé (cubes Three.js) [terminé]
Fait : BackgroundCubes.astro + src/scripts/background-cubes.ts, accueil seulement, chargé après `load`, gates verts, captures clair/sombre 1300/390 sans erreur.
Reste à faire : fusion de la PR par Tommy (déclenche la prod).
Point d'attention : Lighthouse mobile 96 → ~91 (TBT ~220 ms dû à l'init Three.js, LCP inchangé) ; chunk 120 Ko gzip.

## [2026-11-29] Cubes du hero décalés à gauche [terminé]
Fait : groupe 3D placé dans la marge gauche du hero (position et échelle calculées depuis le bord du titre), opacité hero 0,95, rangé en haut et atténué sous 1100 px ; PR en brouillon, gates verts, captures 1300/1600/1920/1000/390 clair et sombre.
Reste à faire : validation du rendu par Tommy sur l'aperçu de branche, puis fusion (déclenche la prod).
Point d'attention : à 1300 px la marge fait ~340 px, le groupe est donc réduit (~50 %) ; Lighthouse mobile 100 en local (le 3D charge à la première interaction).

## [2026-11-29] Fond 3D : bascule alignée sur la mise en page [terminé]
Fait : la bascule gauche/haut des cubes suit le point de rupture lg (1024 px) du hero et une marge minimale de 200 px (PR en brouillon).
Reste à faire : validation de l’utilisateur sur l’aperçu de branche, puis fusion par lui.
Point d’attention : le seuil n’est plus 1280 px ; la nav complète (xl) apparaît plus tard sans effet sur les cubes.

## [2026-12-01] Audit et complétion de la doc utilisateur (PR 47) [partiel]
Fait : 9 pages créées et 9 corrigées en 10 langues, FAQ, MCP, pricing, redirections ; carte Apps sans « authentification visiteur » ; billet du 15/11 retiré.
Reste à faire : ClickUp reste hors Découvrir tant que le connecteur est `unlisted` dans l'app ; lien de support 404 (`support-form.ts`, dépôt de l'app) ; relecture native des traductions.
Point d'attention : le billet de pré-production pourra revenir quand l'offre concernée (option payante du devis) sera confirmée dans le code.

## [2026-12-12] Page Démo interactive — plan [partiel]
Fait : plan rédigé (docs/plans/demo-interactive-plan.md) : îlot React sur /demo, briques shadcn copiées de l'app avec script de synchro, 4 parcours scriptés, 6 PR.
Reste à faire : validation du plan par Tommy, puis PR 1 (socle) à 6 (accueil).
Point d'attention : aucun code écrit avant validation ; CSP à mettre à jour pour le script d'îlot.

## [2026-12-12] Page Démo interactive — 6 PR (socle, Base, Chat IA, Agents, Carto, accueil) [partiel]
- Fait : les 6 PR sont ouvertes (#95 à #100, les parcours empilés sur #95). L'ensemble intégré passe le build et tous les contrôles. Captures des 4 parcours dans les 10 langues, en thème sombre et à 1440 px.
- Reste : le panneau de propriétés du parcours Agents. Il manque aussi un test au clavier de bout en bout, le thème clair, le mode mobile hors FR/JA et une relecture des traductions (ja, ru, zh).
- Attention : fusionner #95 en premier, puis les parcours, puis #96 (qui ouvre l'indexation). Les classes de la démo passent par la feuille du site (+5 Ko gzip sur toutes les pages).

## [2026-12-12] Page Démo — clavier et thème clair [terminé]
- Fait : les 4 parcours se font de bout en bout au clavier et s'affichent bien en thème clair. Le focus ne retombe plus en haut de la page quand le contrôle actif disparaît : il va à la carte de fin, sinon à la cible du guide, sinon à l'onglet. La carte de fin prend le focus.
- Reste : lecteur d'écran réel non testé ; captures en thème clair prises en FR seulement.
- Attention : le maintien du focus (useKeepFocus dans DemoApp.tsx) lit l'attribut data-guide que GuideHint pose sur la scène.

## [2026-12-12] Page Démo — mobile 390 px, 10 langues [terminé]
- Fait : 4 parcours × 10 langues mesurés à 390 px, sans débordement de page. Barre de l'app réduite à la page courante, pastilles de fenêtre masquées et onglets resserrés sur mobile.
- Reste : en japonais, la liste d'onglets dépasse d'1 px (invisible). Les noms de page longs restent tronqués avec « … ».
- Attention : un libellé d'onglet plus long dans une langue refera défiler la liste d'onglets à 390 px.

## [2026-12-12] Page Démo — relecture ja, ru, zh [terminé]
- Fait : 81 corrections appliquées sur les 6 branches. En russe : accords avec les variables, calques, terminologie одобрение/имитация. En chinois : vouvoiement 您 partout, 审批 pour l'approbation, contresens 录入工具. En japonais : 自動化, titres, formule de l'e-mail. Noms fictifs peu crédibles remplacés.
- Reste : à trancher par Tommy, l'espace entre latin et japonais (« AI チャット » ou « AIチャット »), 受注 ou 注文, et 流程 pour « parcours » en chinois. Il faut aussi aligner appUi.ts (你, オートメーション).
- Attention : ces textes ont été relus par des agents, pas par un locuteur natif.

## [2026-12-12] Page Démo — japonais sans espace latin/japonais [terminé]
- Fait : décision de Tommy, pas d'espace entre caractères latins (ou chiffres, variables, gras) et japonais. Appliqué aux 40 lignes ja de la démo (« AIチャット », « 14日間 », « {n}件 »). La branche #96 a été resynchronisée sur #95, ce qui résout le conflit dans demo.ts.
- Reste : 受注 ou 注文, et 流程 en chinois, toujours à trancher. Le reste du site japonais n'est pas harmonisé.
- Attention : le script de la session (ja_nospace) ne touche que les blocs ja ; le chinois garde ses espaces.

## [2026-12-12] Page Démo — 受注 pour « commande » en japonais [terminé]
- Fait : décision de Tommy, 受注 partout dans la démo (3 textes de la cartographie, PR #97).
- Reste : en chinois, trancher 流程 ou 体验路线 pour « parcours ».
- Attention : l'e-mail au client garde ご注文, la formule correcte quand on s'adresse au client.

## [2026-12-12] Page Démo — 流程 conservé en chinois [terminé]
- Fait : décision de Tommy, 流程 reste le mot pour « parcours » en chinois. Aucun texte modifié.
- Reste : rien sur les traductions. Les 6 PR (#95 à #100) attendent la fusion par Tommy.
- Attention : fusionner #95 en premier, puis les parcours, puis #96.
