# État du projet

## [2026-11-29] Fond 3D animé (cubes Three.js) [terminé]
Fait : BackgroundCubes.astro + src/scripts/background-cubes.ts, accueil seulement, chargé après `load`, gates verts, captures clair/sombre 1300/390 sans erreur.
Reste à faire : fusion de la PR par Tommy (déclenche la prod).
Point d'attention : Lighthouse mobile 96 → ~91 (TBT ~220 ms dû à l'init Three.js, LCP inchangé) ; chunk 120 Ko gzip.

## [2026-11-29] Cubes du hero décalés à gauche [terminé]
Fait : groupe 3D placé dans la marge gauche du hero (position et échelle calculées depuis le bord du titre), opacité hero 0,95, rangé en haut et atténué sous 1100 px ; PR en brouillon, gates verts, captures 1300/1600/1920/1000/390 clair et sombre.
Reste à faire : validation du rendu par Tommy sur l'aperçu de branche, puis fusion (déclenche la prod).
Point d'attention : à 1300 px la marge fait ~340 px, le groupe est donc réduit (~50 %) ; Lighthouse mobile 100 en local (le 3D charge à la première interaction).
