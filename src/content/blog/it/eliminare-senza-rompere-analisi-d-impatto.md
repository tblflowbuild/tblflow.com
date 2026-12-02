---
title: "Eliminare senza rompere: analisi d'impatto e Dipendenze"
translationKey: "impact-analysis"
description: "Prima di eliminare un campo, TblFlow elenca ciò che ne dipende, per gravità. Il pannello «Dipendenze» mostra ogni elemento coinvolto, condivisioni incluse."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["analisi-impatto", "dipendenze", "prodotto"]
---

Un campo che sembra inutile è raramente solo. Una vista lo filtra, un'automazione lo legge, un'interfaccia lo mostra, una condivisione lo espone. Lo elimini e tre giorni dopo qualcuno chiede perché la sua tabella è vuota. Il problema non è l'eliminazione: è non sapere, prima, che cosa toccherà.

## Un'analisi d'impatto prima di eliminare

Prima dell'eliminazione di un campo, TblFlow elenca ciò che ne dipende e lo classifica su tre livelli:

- **«si rompe»**: l'elemento smette di funzionare;
- **«peggiora»**: l'elemento continua a funzionare, ma peggio;
- **«da verificare»**: TblFlow non può concludere, tocca a te controllare.

Decidi quindi con cognizione di causa, partendo da ciò che si rompe. Ciò che non hai il diritto di leggere viene conteggiato, mai nominato: sai che ci sono elementi dietro, senza che l'elenco riveli ciò che non ti è aperto.

## Un pannello «Dipendenze»

Per guardare prima ancora di pensare a eliminare, il pannello «Dipendenze» è disponibile su:

- una tabella;
- un campo;
- un connettore;
- un'automazione;
- un'interfaccia.

Ogni elemento elencato è accompagnato da un link: apri direttamente ciò che dipende dall'oggetto che stai esaminando, senza rovistare nelle impostazioni una per una.

## Un perimetro esteso: condivisioni e assistenti IA

L'analisi d'impatto include ora le condivisioni e ciò che è esposto agli assistenti IA collegati. Un campo può così sembrare innocuo nelle tue tabelle e alimentare comunque una condivisione o una risorsa che i tuoi assistenti usano.

Un assistente IA collegato può anche richiedere questa analisi. Valgono le stesse regole: non vede mai il nome di un elemento a cui non hai accesso, che viene soltanto conteggiato.

## Schede di approvazione più affidabili

Quando la chat IA propone una modifica, questa assume la forma di una scheda da approvare: nulla cambia senza il tuo consenso. Una scheda che si mostra male è una scheda che non si osa approvare. Ora un blocco sconosciuto viene mostrato correttamente invece di rompere la scheda, e puoi continuare a leggere ciò che viene proposto prima di decidere.

## Da ricordare

- Prima di eliminare un campo, TblFlow classifica ciò che ne dipende: «si rompe», «peggiora» o «da verificare».
- Il pannello «Dipendenze» esiste su una tabella, un campo, un connettore, un'automazione e un'interfaccia, con un link a ogni elemento.
- L'analisi copre anche le condivisioni e ciò che è esposto agli assistenti IA collegati; ciò che non puoi leggere viene conteggiato, mai nominato.
