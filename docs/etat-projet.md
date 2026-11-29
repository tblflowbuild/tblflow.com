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
