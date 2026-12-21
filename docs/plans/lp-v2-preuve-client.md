# Gabarit de cas client pour la landing v2

## 1. Où ça s'insère

L'emplacement existe déjà :

- Composant : `src/components/v2/ProofSlot.astro`. Il ne rend **rien** tant que `proof` n'est pas défini.
- Données : le champ optionnel `V2Extra.proofCase` dans `src/data/v2/*.ts` (type dans `src/data/v2/types.ts`) : `{ quote: string; attribution: string; result?: string }`. Aujourd'hui il est vide dans toutes les langues.
- `src/data/testimonials.ts` reste **inchangé** : ses entrées sont des exemples de forme, non publiés, et ne doivent jamais être présentés comme de vrais clients.

Publier un cas = renseigner `proofCase` dans le fichier de chaque langue, après avoir réuni tout ce qui suit.

## 2. Champs à fournir

| Champ | Contenu attendu | Remarque |
| --- | --- | --- |
| Secteur | Secteur d'activité du client | Large si anonymisation (section 4) |
| Taille | Nombre de personnes, en fourchette (ex. 10 à 50) | Fourchette obligatoire si anonymisation |
| Situation de départ | Ce qui se passait avant, en deux ou trois phrases factuelles | Décrit par le client, pas par nous |
| Heures de ressaisie supprimées par mois | Un nombre, avec **méthode de mesure** (journal de temps, relevé avant/après, estimation par l'équipe) et **période** (ex. « sur le troisième trimestre ») | Chiffre vérifiable : le client doit pouvoir le confirmer, nous devons pouvoir le reconstituer |
| Outils remplacés | Catégories d'outils (« tableur partagé », « échanges par e-mail ») | **Aucun nom de concurrent dans la page** |
| Citation exacte | Mot pour mot, avec la langue dans laquelle elle a été donnée | Pas de reformulation (section 7) |
| Nom et fonction | Prénom, nom, fonction, entreprise, ou formulation anonymisée | Selon l'accord |
| Accord écrit | Formulaire signé (annexe) | Obligatoire avant toute publication |
| Logo | **Non par défaut** | Seulement avec accord écrit explicite sur ce point précis |
| Date de l'accord et de la mesure | Dates | Pour la relecture annuelle |

## 3. Correspondance avec `proofCase`

| Champ du gabarit | Champ `proofCase` |
| --- | --- |
| Citation exacte | `quote` |
| Nom et fonction, ou version anonymisée (+ secteur et taille) | `attribution` |
| Heures supprimées + période + méthode, en une phrase | `result` (facultatif) |

Les autres champs (situation de départ, outils remplacés, accord) ne sont pas affichés par le composant actuel : ils servent de pièces justificatives, conservées avec l'accord écrit.

## 4. Anonymisation

Règles quand le client ne veut pas être nommé :

- Secteur **large** (« services aux entreprises » plutôt qu'une spécialité rare).
- Taille en **fourchette**, jamais le nombre exact.
- **Aucun nom, aucun lieu identifiant** (ville, région, enseigne, produit distinctif).
- Aucun détail qui, recoupé, désigne l'entreprise (client emblématique, événement daté connu).
- Attribution type : « Responsable des opérations, entreprise de services de 10 à 50 personnes ».
- Une citation anonymisée reste soumise à l'accord écrit et à la vérification du chiffre.

## 5. Gabarit prêt à remplir

```yaml
cas_client:
  secteur: "<à renseigner>"
  taille: "<à renseigner : fourchette>"
  situation_de_depart: "<à renseigner>"
  resultat:
    heures_ressaisie_supprimees_par_mois: "<à renseigner>"
    methode_de_mesure: "<à renseigner>"
    periode: "<à renseigner>"
  outils_remplaces: "<à renseigner : catégories, sans nom de concurrent>"
  citation:
    texte_exact: "<à renseigner>"
    langue_d_origine: "<à renseigner : code de langue>"
  attribution:
    mode: "<nominative | anonymisée>"
    texte: "<à renseigner>"
  logo: "non"            # ne passer à "oui" qu'avec accord écrit explicite
  accord_ecrit:
    reference_du_document: "<à renseigner>"
    date: "<à renseigner>"
    langues_autorisees: "<à renseigner>"
    duree: "<à renseigner>"
```

Format de sortie correspondant dans `src/data/v2/<langue>.ts` (valeurs volontairement non renseignées, à ne jamais publier telles quelles) :

```ts
proofCase: {
  quote: '<à renseigner : citation exacte>',
  attribution: '<à renseigner : fonction, secteur, taille en fourchette>',
  result: '<à renseigner : nombre d’heures par mois, période, méthode>', // facultatif
},
```

## 6. Traduction en 10 langues et relecture

Langues du site : de, en, es, fr, it, ja, ru, tr, uk, zh.

1. La citation est publiée dans la langue où elle a été donnée. Une traduction n'est plus ce que la personne a dit : si on la traduit, l'accord écrit doit **expressément** couvrir la traduction et chaque langue concernée (champ `langues_autorisees`).
2. Si l'accord ne couvre pas la traduction : publier la citation dans sa langue d'origine, avec une mention de langue, et réserver la traduction aux seuls éléments rédigés par nous (`attribution`, `result`).
3. Traduire les éléments rédigés (`attribution`, `result`) vers les 10 langues sans changer le chiffre, la période ni la méthode.
4. Chaque traduction est relue par un locuteur natif ; il vérifie le sens, le registre professionnel, le format des nombres et des unités, et l'absence d'ajout.
5. Le client valide la traduction de sa citation si l'accord le prévoit.
6. Un même chiffre dans les 10 fichiers : vérification par recherche dans `src/data/v2/`.

## 7. Contrôles avant publication

- [ ] Accord écrit signé, dans le périmètre prévu, avec date
- [ ] Citation copiée mot pour mot de la source écrite par le client
- [ ] Chiffre d'heures reconstituable : méthode, période, pièce justificative conservée
- [ ] Aucun nom de concurrent dans les textes
- [ ] Logo absent, sauf accord écrit explicite
- [ ] Anonymisation conforme à la section 4, si choisie
- [ ] 10 langues renseignées, relues par un natif
- [ ] Le même chiffre et la même période partout
- [ ] `src/data/testimonials.ts` non modifié et ses exemples toujours non publiés
- [ ] Rendu vérifié de la section sur ordinateur et mobile, dans au moins deux langues
- [ ] Date de réexamen notée (accord et chiffre à reconfirmer chaque année)

## 8. Interdit

- Publier un chiffre non vérifiable, arrondi à la hausse, extrapolé ou estimé sans le dire.
- Publier un témoignage reformulé, raccourci au point d'en changer le sens, ou rédigé par nous, sans accord écrit sur le texte final.
- Afficher un logo sans accord écrit explicite sur ce point.
- Inventer un client, une citation, un chiffre ou une période, ou reprendre les exemples de `testimonials.ts` comme s'ils étaient réels.
- Nommer un concurrent ou un outil précis remplacé.
- Garder le cas en ligne après un retrait demandé par le client (suppression dans un délai convenu).

## Annexe : formulaire d'accord type (à faire valider juridiquement)

> **Accord de publication d'un cas client**
>
> Entreprise : <à renseigner>  Signataire (nom, fonction) : <à renseigner>
>
> 1. **Contenu autorisé** : la citation exacte suivante : « <à renseigner> » ; l'attribution : <à renseigner> ; le résultat : <à renseigner> (méthode et période : <à renseigner>).
> 2. **Périmètre** : site web TblFlow, page d'accueil de la landing et ses versions linguistiques. Autres supports : oui / non (rayer).
> 3. **Nom de l'entreprise** : cité / anonymisé (rayer). **Logo** : autorisé / non autorisé (rayer ; non autorisé par défaut).
> 4. **Langues** : publication dans la langue d'origine uniquement / traduction autorisée vers : <à renseigner>.
> 5. **Durée** : <à renseigner> à compter du <à renseigner>, reconduite seulement par accord.
> 6. **Droit de retrait** : l'entreprise peut demander le retrait à tout moment par écrit à <adresse à renseigner> ; TblFlow retire le contenu sous <délai à renseigner> jours.
> 7. **Exactitude** : l'entreprise confirme que le chiffre cité est exact selon sa propre mesure.
>
> Date : <à renseigner>  Signature : <à renseigner>
