---
title: "Impact analysis: know what breaks before you delete"
date: 2026-11-28
translationKey: "impact-analysis"
type: "feature"
---

- **Before you delete a field**, TblFlow lists what depends on it: formulas and links, views (including the fields used by forms) and automations.
- **A severity for each dependency**: “breaks”, “degrades” or “to check”.
- **The deletion warning** now also lists the automations affected.
- **Your permissions are respected**: an item you aren’t allowed to read is counted, never named.
- **A documented API** exposes this analysis.
