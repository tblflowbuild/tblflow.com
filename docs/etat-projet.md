# État du projet

## [2026-11-29] Fond 3D animé (cubes Three.js) [terminé]
Fait : BackgroundCubes.astro + src/scripts/background-cubes.ts, accueil seulement, chargé après `load`, gates verts, captures clair/sombre 1300/390 sans erreur.
Reste à faire : fusion de la PR par Tommy (déclenche la prod).
Point d'attention : Lighthouse mobile 96 → ~91 (TBT ~220 ms dû à l'init Three.js, LCP inchangé) ; chunk 120 Ko gzip.
