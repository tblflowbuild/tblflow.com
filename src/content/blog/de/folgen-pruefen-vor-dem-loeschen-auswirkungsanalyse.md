---
title: "Sicher löschen: Auswirkungsanalyse und „Abhängigkeiten“"
translationKey: "impact-analysis"
description: "Vor dem Löschen eines Felds erfasst TblFlow dessen Abhängigkeiten, nach Schwere eingestuft. Der Bereich „Abhängigkeiten“ listet jedes Element, auch Freigaben."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["auswirkungsanalyse", "abhaengigkeiten", "produkt"]
---

Ein Feld, das überflüssig wirkt, steht selten allein. Eine Ansicht filtert danach, eine Automatisierung liest es, eine Oberfläche zeigt es an, eine Freigabe macht es zugänglich. Man löscht es, und drei Tage später fragt jemand, warum seine Tabelle leer ist. Das Problem ist nicht das Löschen selbst, sondern dass man vorher nicht weiß, was es betrifft.

## Eine Auswirkungsanalyse vor dem Löschen

Bevor ein Feld gelöscht wird, erfasst TblFlow, was davon abhängt, und stuft es in drei Stufen ein:

- **„bricht“**: Das Element funktioniert nicht mehr;
- **„beeinträchtigt“**: Das Element funktioniert weiter, aber schlechter;
- **„zu prüfen“**: TblFlow kann keine Aussage treffen, Sie müssen selbst nachsehen.

So entscheiden Sie in Kenntnis der Lage und beginnen mit dem, was bricht. Was Sie nicht lesen dürfen, wird mitgezählt, aber nie benannt: Sie wissen, dass dahinter Elemente liegen, ohne dass die Liste preisgibt, was Ihnen nicht offensteht.

## Ein Bereich „Abhängigkeiten“

Um nachzusehen, noch bevor Sie ans Löschen denken, gibt es den Bereich „Abhängigkeiten“ bei:

- einer Tabelle;
- einem Feld;
- einem Konnektor;
- einer Automatisierung;
- einer Oberfläche.

Jedes aufgeführte Element hat einen Link: Sie öffnen direkt, was von dem untersuchten Objekt abhängt, ohne die Einstellungen einzeln zu durchsuchen.

## Ein erweiterter Umfang: Freigaben und KI-Assistenten

Die Auswirkungsanalyse umfasst jetzt auch Freigaben und alles, was für verbundene KI-Assistenten zugänglich ist. Ein Feld kann in Ihren Tabellen harmlos wirken und trotzdem eine Freigabe oder eine Ressource speisen, die Ihre Assistenten nutzen.

Auch ein verbundener KI-Assistent kann diese Analyse abrufen. Es gelten dieselben Regeln: Er sieht nie den Namen eines Elements, auf das Sie keinen Zugriff haben, es wird nur mitgezählt.

## Zuverlässigere Freigabekarten

Schlägt der KI-Chat eine Änderung vor, erscheint sie als Karte zur Freigabe: Ohne Ihre Zustimmung ändert sich nichts. Eine Karte, die fehlerhaft angezeigt wird, genehmigt man ungern. Ein unbekannter Block wird jetzt sauber angezeigt, statt die Karte zu zerstören, und Sie lesen weiter, was vorgeschlagen wird, bevor Sie entscheiden.

## Zum Mitnehmen

- Bevor ein Feld gelöscht wird, stuft TblFlow ein, was davon abhängt: „bricht“, „beeinträchtigt“ oder „zu prüfen“.
- Der Bereich „Abhängigkeiten“ gibt es bei einer Tabelle, einem Feld, einem Konnektor, einer Automatisierung und einer Oberfläche, mit einem Link zu jedem Element.
- Die Analyse umfasst auch Freigaben und alles, was für verbundene KI-Assistenten zugänglich ist; was Sie nicht lesen dürfen, wird mitgezählt, aber nie benannt.
