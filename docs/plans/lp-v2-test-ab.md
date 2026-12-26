# Plan de test A/B de la landing v2

Statut : **préparé, non activé.** Rien dans ce document n'est en production. Chaque étape d'activation exige une décision de Tommy (section 13).

## 1. Objectif

Mesurer si le nouveau hero (deux colonnes, H1 « ressaisies », carrousel) augmente le nombre d'inscriptions à l'essai effectivement créées par visiteur, par rapport au hero actuel de la v2 corrigée. Une seule variable change entre les deux variantes.

## 2. Variantes

| Variante | Contenu |
| --- | --- |
| A | v2 après la vague 1, hero actuel |
| B | v2 après la vague 1, hero en deux colonnes avec H1 « ressaisies » et carrousel |

**Variante B figée (proposition, à valider par Tommy) : une seule variable, le titre du hero.**

| Variante | Titre (H1) | Phrase sous le titre |
| --- | --- | --- |
| A (`/{lang}/v2`) | « Repérez les ressaisies qui vous coûtent, puis supprimez-les. » (angle problème) | « Vos données, vos process et vos outils au même endroit. Une IA qui propose, vous qui validez. » |
| B (`/{lang}/v2-b`) | « Vos données, vos process et vos outils au même endroit. Une IA qui propose, vous qui validez. » (angle solution) | « TblFlow remplace l'empilement de tableurs, d'outils isolés et de ressaisies par un seul espace de travail… » |

Boutons, carrousel, sections, ordre, tarifs : identiques. Aucun texte nouveau : B réutilise des chaînes déjà traduites dans les 10 langues. Les deux pages partagent `src/components/v2/V2Page.astro` ; `/v2-b` est noindex, canonical vers `/v2`, hors sitemap, liens d'inscription en `utm_content=B`.

## 3. Indicateurs

- **Principal** : inscriptions à l'essai créées par visiteur, tous plans confondus (`trial`, `free`, `business`).
- **Secondaires** : clics vers la démo ; défilement jusqu'aux tarifs ; usage du calculateur ; rebond sur mobile.
- **Source de vérité** : le compte créé dans l'application, rattaché à la variante. Google Analytics est désactivé par défaut, donc une partie du trafic n'y est pas comptée : les indicateurs secondaires sont indicatifs, seul l'indicateur principal fait foi.

## 4. Rattachement des inscriptions à la variante

Fonction `signupUrl(plan, variante)` à ajouter dans `src/config.ts`. Elle ajoute aux liens d'inscription **de la v2 uniquement** :

```
utm_source=site
utm_medium=landing
utm_campaign=lp-v2
utm_content=A|B
```

| Plan | Lien produit |
| --- | --- |
| `'trial'` | `?plan=pro-trial` |
| `'free'` | sans paramètre `plan` |
| `'business'` | `?plan=business` |

Les autres pages du site gardent leurs liens actuels, sans paramètres utm de ce test.

### À valider côté produit (invérifiable depuis ce dépôt)

Ce dépôt est celui du site marketing : il ne contient pas le code de l'application. On ne peut donc pas vérifier que l'application conserve les paramètres utm jusqu'à la création du compte. **Sans cette conservation, le test est inexploitable.**

Question exacte à poser à l'équipe produit :

> Quand un visiteur arrive sur la page d'inscription avec `?plan=pro-trial&utm_source=site&utm_medium=landing&utm_campaign=lp-v2&utm_content=B`, les quatre paramètres utm sont-ils enregistrés sur le compte créé (champ ou événement consultable), y compris si l'inscription passe par un fournisseur d'identité externe ou par une étape de confirmation d'adresse e-mail ? Pouvez-vous en extraire le nombre de comptes par valeur de `utm_content` sur une période donnée ?

Tant que la réponse n'est pas « oui », ne pas activer le test.

## 5. Répartition des visiteurs sans cookie

### Option 1 : deux chemins

- `/{lang}/v2` sert la variante A, `/{lang}/v2-b` sert la variante B.
- Le trafic est réparti par la source de campagne : chaque source (lien de newsletter, annonce, etc.) pointe vers un seul des deux chemins.
- Avantage : aucune logique serveur, aucune donnée sur le visiteur.
- Limite : les populations dépendent de la source ; il faut répartir des sources comparables entre A et B, sinon la comparaison est biaisée. Les pages `v2-b` n'existent pas encore.

### Option 2 : répartition dans le Worker

Dans `worker/index.js`, derrière le drapeau d'environnement `LP_AB_TEST` :

- **Désactivé par défaut.** Valeur `'on'` pour activer. Toute autre valeur, ou l'absence de la variable, laisse le comportement actuel.
- Le Worker choisit A ou B à partir d'une **empreinte éphémère non stockée** : hachage de l'adresse IP et de l'agent utilisateur, calculé à la requête, **jamais conservé ni journalisé**.
- Pour B, il sert en interne (sans redirection visible) la page `/{lang}/v2-b/`, avec **repli sur A** si cette page n'existe pas.
- Le lien d'inscription de la page servie porte le bon `utm_content`.

### Limites à signaler

- Sans cookie, le même visiteur peut changer de variante s'il change d'adresse IP (réseau mobile, domicile puis bureau) ou d'agent utilisateur : il peut voir A puis B. Cela dilue légèrement l'écart mesuré.
- Plusieurs personnes derrière une même adresse et un même navigateur reçoivent la même variante : cela réduit la taille effective de l'échantillon.
- **À valider avec la politique de confidentialité** : même éphémère, le hachage d'une adresse IP est un traitement de donnée personnelle. Vérifier que la politique actuelle le couvre, ou la mettre à jour avant l'activation.
- Les pages `v2-b` n'existent pas encore : elles sont **à créer à l'activation**, dans les 10 langues.

## 6. Événements de suivi par variante

Uniquement pour les visiteurs ayant consenti (Google Analytics reste désactivé par défaut) :

| Événement GA4 | Paramètres |
| --- | --- |
| `lp_signup_click` | `variant` (lu dans `utm_content`), `plan`, `link_location` : clic sur un lien d'inscription `utm_campaign=lp-v2` (en plus du `trial_click` existant, qui ne porte pas la variante) |
| `lp_calculator_use` | `variant` : première saisie dans le calculateur, une fois par visite |
| `lp_demo_click` | `variant` : clic vers la page de démo |
| `lp_pricing_view` | `variant` : la grille de tarifs entre dans l'écran, une fois |

Code : `src/scripts/lp-events.ts`, chargé par `/{lang}/v2` uniquement.

Rappel : le trafic sans consentement n'est pas compté ici. C'est pourquoi la source de vérité reste le compte créé dans l'application (section 3).

## 7. Durée et taille d'échantillon

Aucun taux de base ni volume de trafic n'est connu : les cases ci-dessous sont **à renseigner** avant de décider de la durée.

| Donnée | Valeur |
| --- | --- |
| Taux de base p1 (inscriptions à l'essai créées / visiteurs, variante A) | à renseigner |
| Écart minimal détectable (absolu, en points) | à renseigner |
| p2 = p1 + écart | à renseigner |
| Visiteurs par semaine et par variante | à renseigner |

Formule classique pour comparer deux proportions (bilatéral, α = 5 %, puissance 80 %) : nombre de visiteurs **par variante**

```
n = (z_α/2 + z_β)² × [ p1(1 − p1) + p2(1 − p2) ] / (p2 − p1)²
avec z_α/2 = 1,96 et z_β = 0,84, soit (z_α/2 + z_β)² ≈ 7,85
```

Durée en semaines = n ÷ visiteurs par semaine et par variante, **arrondie à la semaine pleine supérieure, avec un minimum de deux semaines pleines** (pour couvrir deux fois les jours de semaine et le week-end).

## 8. Règle d'arrêt

- Fixer avant le lancement : taille d'échantillon, date de fin, indicateur principal, écart minimal détectable.
- **Pas de regard anticipé** : on ne tranche pas sur des résultats intermédiaires, on ne prolonge pas parce que le résultat déplaît, on n'arrête pas parce qu'il plaît. Les chiffres se lisent à la date de fin prévue.
- Arrêt anticipé admis uniquement pour un défaut avéré (lien cassé, page illisible sur une famille d'appareils) : corriger, puis redémarrer le décompte.
- Critère de décision (vague 3) : écart significatif sur les inscriptions à l'essai créées, au seuil fixé ci-dessus. Sans écart significatif, A reste en place.

## 9. Séance d'observation avec cinq prospects (avant le test)

Objectif : repérer les blocages que les chiffres ne montrent pas.

- **Recrutement** : cinq personnes correspondant à la cible (responsables d'équipe ou de PME qui ressaisissent des données), qui ne connaissent pas TblFlow, sans lien avec l'équipe. Mélange mobile et ordinateur. Prévenir de la durée (30 minutes) et demander l'accord pour la prise de notes.
- **Consigne neutre**, lue telle quelle : « Voici une page web. Faites comme si vous l'aviez trouvée en cherchant un outil pour votre travail. Dites à voix haute ce que vous pensez en la parcourant. Il n'y a pas de bonne ou de mauvaise réponse : c'est la page qu'on teste, pas vous. » Aucune explication du produit, aucune aide pendant la tâche.
- **Tâches**, dans cet ordre :
  1. Dire en une phrase ce que propose l'outil.
  2. Trouver le prix et dire quel plan conviendrait.
  3. Trouver comment voir une démo.
  4. Démarrer un essai (jusqu'à l'écran d'inscription, sans créer de compte).
  5. Utiliser le calculateur, s'il est présent.
- **Ce qu'on note** : la reformulation spontanée de la promesse ; les hésitations et retours en arrière ; les endroits où la personne ne trouve pas ; les mots qu'elle emploie à la place des nôtres ; les questions restées sans réponse ; les clics manqués sur mobile.
- **Grille** (une ligne par personne et par tâche) : réussie seule / réussie avec hésitation / échec ; durée approximative ; citation exacte ; blocage observé.
- **Restitution** : un tableau de synthèse, les blocages classés par nombre de personnes touchées (sur cinq), les citations exactes, puis les corrections proposées.
- **Critères de passage** : la promesse est reformulée correctement par au moins quatre personnes sur cinq ; les tâches 2, 3 et 4 sont réussies par au moins quatre sur cinq ; aucun blocage bloquant partagé par deux personnes ou plus n'est resté sans correction.

## 10. Checklist d'activation (dans l'ordre)

- [ ] Séance d'observation faite, critères de passage atteints (section 9)
- [ ] Réponse de l'équipe produit sur la conservation des paramètres utm (section 4)
- [ ] Politique de confidentialité vérifiée pour l'empreinte éphémère (option 2 seulement)
- [ ] Variante B figée avec Tommy ; pages `/{lang}/v2-b/` créées dans les 10 langues (de, en, es, fr, it, ja, ru, tr, uk, zh)
- [ ] `signupUrl(plan, variante)` ajoutée dans `src/config.ts` et utilisée dans les liens d'inscription de la v2 uniquement
- [ ] Événements `lp_signup_click`, `lp_calculator_use`, `lp_demo_click`, `lp_pricing_view` envoyés avec `variant`, après consentement
- [ ] Vérification à la main : chaque lien d'inscription, plan par plan, variante par variante, jusqu'à l'application
- [ ] Taux de base, écart minimal détectable et durée renseignés (section 7), date de fin notée
- [ ] Option 2 : déployer le code avec `LP_AB_TEST` absent, vérifier que rien ne change, puis passer à `'on'`
- [ ] Surveiller les défauts (pas les résultats) pendant la durée prévue
- [ ] Lire les résultats à la date de fin, décider, puis remettre `LP_AB_TEST` à sa valeur désactivée

## 11. Hors périmètre

Aucune statistique de marché n'est avancée dans ce plan et aucun nom de concurrent n'y figure. Toute valeur chiffrée à venir provient de nos propres mesures.

## 12. Retour arrière

Option 1 : retirer les liens vers `/v2-b`. Option 2 : retirer `LP_AB_TEST` ou le régler sur une valeur autre que `'on'` ; le Worker sert à nouveau uniquement A.

## 13. Décisions à prendre par Tommy

1. Contenu exact de la variante B (hero seul, ou hero et reste de la vague 2).
2. Option de répartition : deux chemins (1) ou Worker (2).
3. Validation de la politique de confidentialité pour l'empreinte éphémère (option 2).
4. Taux de base, écart minimal détectable et date de début, une fois les données de trafic réunies.
5. Interlocuteur côté produit pour la question de la section 4, et délai de réponse.
6. Mobile et ordinateur : test commun ou analyse séparée du rebond mobile.
