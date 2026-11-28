---
title: "Análisis de impacto: saber qué se rompe antes de eliminar"
date: 2026-11-28
translationKey: "impact-analysis"
type: "feature"
---

- **Antes de eliminar un campo**, TblFlow enumera lo que depende de él: fórmulas y vínculos, vistas (incluidos los campos que usan los formularios) y automatizaciones.
- **Una gravedad por dependencia**: «rompe», «degrada» o «por revisar».
- **El aviso de eliminación** ahora también enumera las automatizaciones afectadas.
- **Se respetan tus permisos**: un elemento que no tienes derecho a leer se cuenta, pero nunca se nombra.
- **Una API documentada** expone este análisis.
