---
title: "Supprimer sans casser : analyse d'impact et Dépendances"
translationKey: "impact-analysis"
description: "Avant de supprimer un champ, TblFlow recense ce qui en dépend, classé par gravité. Le panneau « Dépendances » liste chaque élément, partages compris."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["analyse-d-impact", "dependances", "produit"]
---

Un champ qui semble inutile est rarement seul. Une vue le filtre, une automatisation le lit, une interface l'affiche, un partage l'expose. On le supprime, et trois jours plus tard quelqu'un demande pourquoi son tableau est vide. Le problème n'est pas la suppression : c'est de ne pas savoir, avant, ce qu'elle va toucher.

## Une analyse d'impact avant de supprimer

Avant la suppression d'un champ, TblFlow recense ce qui en dépend et le classe selon trois niveaux :

- **« casse »** : l'élément cesse de fonctionner ;
- **« dégrade »** : l'élément continue, mais moins bien ;
- **« à vérifier »** : TblFlow ne peut pas conclure, c'est à vous de regarder.

Vous décidez donc en connaissance de cause, en commençant par ce qui casse. Ce que vous n'avez pas le droit de lire est compté, jamais nommé : vous savez qu'il y a des éléments derrière, sans que la liste ne révèle ce qui ne vous est pas ouvert.

## Un panneau « Dépendances »

Pour regarder avant même de penser à supprimer, le panneau « Dépendances » est disponible sur :

- une table ;
- un champ ;
- un connecteur ;
- une automatisation ;
- une interface.

Chaque élément listé est accompagné d'un lien : vous ouvrez directement ce qui dépend de l'objet que vous examinez, sans fouiller les réglages un par un.

## Un périmètre élargi : partages et assistants IA

L'analyse d'impact inclut désormais les partages et ce qui est exposé aux assistants IA connectés. Un champ peut ainsi sembler inoffensif dans vos tables et pourtant alimenter un partage ou une ressource que vos assistants utilisent.

Un assistant IA connecté peut aussi demander cette analyse. Les mêmes règles s'appliquent : il ne voit jamais le nom d'un élément auquel vous n'avez pas accès, il est seulement compté.

## Des cartes d'approbation plus fiables

Quand le chat IA propose une modification, elle prend la forme d'une carte à approuver : rien ne change sans votre accord. Une carte qui s'affiche mal est une carte qu'on n'ose pas approuver. Désormais, un bloc inconnu s'affiche proprement au lieu de casser la carte, et vous continuez à lire ce qui est proposé avant de décider.

## À retenir

- Avant de supprimer un champ, TblFlow classe ce qui en dépend : « casse », « dégrade » ou « à vérifier ».
- Le panneau « Dépendances » existe sur une table, un champ, un connecteur, une automatisation et une interface, avec un lien vers chaque élément.
- L'analyse couvre aussi les partages et ce qui est exposé aux assistants IA connectés ; ce que vous ne pouvez pas lire est compté, jamais nommé.
