---
title: "Eliminar sin romper: análisis de impacto y Dependencias"
translationKey: "impact-analysis"
description: "Antes de eliminar un campo, TblFlow enumera lo que depende de él y lo clasifica por gravedad. Un panel «Dependencias» lista cada elemento afectado."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["analisis-de-impacto", "dependencias", "producto"]
---

Un campo que parece inútil rara vez está solo. Una vista lo filtra, una automatización lo lee, una interfaz lo muestra, un uso compartido lo expone. Lo eliminas, y tres días después alguien pregunta por qué su tabla está vacía. El problema no es la eliminación: es no saber, de antemano, qué va a afectar.

## Un análisis de impacto antes de eliminar

Antes de eliminar un campo, TblFlow enumera lo que depende de él y lo clasifica en tres niveles:

- **«rompe»**: el elemento deja de funcionar;
- **«degrada»**: el elemento sigue funcionando, pero peor;
- **«por revisar»**: TblFlow no puede concluir, te toca mirarlo a ti.

Decides así con conocimiento de causa, empezando por lo que rompe. Lo que no tienes permiso para leer se cuenta, pero nunca se nombra: sabes que hay elementos detrás, sin que la lista revele lo que no está abierto para ti.

## Un panel «Dependencias»

Para mirar antes incluso de pensar en eliminar, el panel «Dependencias» está disponible en:

- una tabla;
- un campo;
- un conector;
- una automatización;
- una interfaz.

Cada elemento listado va acompañado de un enlace: abres directamente lo que depende del objeto que examinas, sin revisar los ajustes uno por uno.

## Un alcance ampliado: usos compartidos y asistentes de IA

El análisis de impacto incluye ahora los usos compartidos y lo que está expuesto a los asistentes de IA conectados. Un campo puede parecer inofensivo en tus tablas y, aun así, alimentar un uso compartido o un recurso que tus asistentes utilizan.

Un asistente de IA conectado también puede solicitar este análisis. Se aplican las mismas reglas: nunca ve el nombre de un elemento al que no tienes acceso, solo se cuenta.

## Tarjetas de aprobación más fiables

Cuando el chat de IA propone una modificación, adopta la forma de una tarjeta por aprobar: nada cambia sin tu visto bueno. Una tarjeta que se muestra mal es una tarjeta que no te atreves a aprobar. Ahora, un bloque desconocido se muestra correctamente en lugar de romper la tarjeta, y sigues leyendo lo que se propone antes de decidir.

## A retener

- Antes de eliminar un campo, TblFlow clasifica lo que depende de él: «rompe», «degrada» o «por revisar».
- El panel «Dependencias» existe en una tabla, un campo, un conector, una automatización y una interfaz, con un enlace a cada elemento.
- El análisis cubre también los usos compartidos y lo que está expuesto a los asistentes de IA conectados; lo que no puedes leer se cuenta, nunca se nombra.
