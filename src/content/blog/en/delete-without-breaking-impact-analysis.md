---
title: "Delete safely: impact analysis and the Dependencies panel"
translationKey: "impact-analysis"
description: "Before you delete a field, TblFlow lists what depends on it, ranked by severity. A Dependencies panel links to each item, and the analysis now covers shares."
publishedAt: 2026-12-02
author: "TblFlow"
tags: ["impact-analysis", "dependencies", "product"]
---

A field that looks unused is rarely alone. A view filters on it, an automation reads it, an interface displays it, a share exposes it. You delete it, and three days later someone asks why their table is empty. The problem is not the deletion itself: it is not knowing, beforehand, what it will touch.

## An impact analysis before you delete

Before a field is deleted, TblFlow lists what depends on it and ranks each item on three levels:

- **"breaks"**: the item stops working;
- **"degrades"**: the item keeps working, but worse;
- **"to check"**: TblFlow cannot conclude, so it is up to you to look.

You decide with the facts in front of you, starting with what breaks. What you aren't allowed to read is counted, never named: you know there are items behind it, without the list revealing what is not open to you.

## A "Dependencies" panel

To look before you even think about deleting, the "Dependencies" panel is available on:

- a table;
- a field;
- a connector;
- an automation;
- an interface.

Each item listed comes with a link, so you open what depends on the object you are examining directly, without digging through settings one by one.

## A wider scope: shares and AI assistants

The impact analysis now includes shares and what is exposed to connected AI assistants. A field can look harmless in your tables and still feed a share or a resource your assistants use.

A connected AI assistant can also ask for this analysis. The same rules apply: it never sees the name of an item you don't have access to, which is only counted.

## More reliable approval cards

When the AI chat proposes a change, it comes as a card to approve: nothing changes without your approval. A card that displays badly is a card you hesitate to approve. Now, an unknown block displays cleanly instead of breaking the card, and you can keep reading what is proposed before you decide.

## Key takeaways

- Before a field is deleted, TblFlow ranks what depends on it: "breaks", "degrades" or "to check".
- The "Dependencies" panel exists on a table, a field, a connector, an automation and an interface, with a link to each item.
- The analysis also covers shares and what is exposed to connected AI assistants; what you can't read is counted, never named.
