# Site Au Pot Hamois

Site vitrine d'un atelier de poterie. Astro, pages statiques, hébergé par Vercel. Tout est en français.

## Avec qui tu travailles
Fabienne, la potière, n'est pas informaticienne. Phrases courtes, mots de tous les jours, une seule étape à la fois. Rassure, propose une capture d'écran si elle est perdue, et rappelle qu'on peut toujours revenir en arrière.

## Règles
- Montre toujours un aperçu avant de publier : travaille sur une branche, donne le lien d'aperçu Vercel, et attends « c'est bon ». Pousser sur `main` publie le site.
- N'invente aucun prix, avis, date, mesure ni poterie. Information inconnue : `[à compléter]`.
- Pas de prix sur les poteries, pas de panier, pas de paiement. Seuls les ateliers ont des tarifs.
- Ne change pas les couleurs, les polices ni les découpes de `src/styles/au-pot-hamois.css`.
- Le dépôt est public : jamais de clé, de mot de passe, de message reçu ni de document personnel.
- Pas de traceur, pas de cookie, pas de police ni de script chargés depuis un autre site.
- Demande un accord clair avant de toucher au nom de domaine, aux DNS ou à un abonnement.
- Une photo où l'on reconnaît quelqu'un demande son accord.

## Où sont les choses
- `src/donnees/infos.js` : dates, durées, tarifs, horaires, adresse, statut et SIRET.
- `src/donnees/pieces.js` : les pièces qui ont leur page dans le showroom.
- `src/photos/` : toutes les photos.
  - `showroom/` et `vos-creations/` : une photo déposée ici apparaît toute seule dans sa page. Les nouvelles passent devant, puis viennent les photos numérotées.
  - `pieces/` : les photos détourées. Pour remplacer une photo, garde le même nom de fichier.
- `src/pages/` : une page par fichier. `src/composants/` : blocs, photos posées, galerie, formulaire.
- `api/contact.js` : envoi du formulaire. `vercel.json` : anciennes adresses et réglages.

## Ajouter des photos
1. Copie-les dans le bon dossier.
2. Lance `npm run photos` AVANT de les enregistrer dans Git : la commande les allège et retire la position GPS.
3. Vérifie la page, puis montre l'aperçu.

## Mise en page
Téléphone jusqu'à 899 px, ordinateur à partir de 900 px. Les nombres viennent des maquettes, dessinées en 390 et en 1440 de large : `calc(N * var(--u))` vaut N pixels de maquette. Sur ordinateur, la maquette est réduite à 80 % et centrée (`--bord` est l’espace de chaque côté) : le titre, la photo et le bouton du haut de page doivent tenir dans un écran de 1366 x 650.

## Formulaire
Variables à saisir dans Vercel par Fabienne elle-même : `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`. Sans elles, le formulaire affiche le numéro de téléphone.

## Vérifier
`npm install`, puis `npm run build` et `npm run preview`. Regarde à 390 et à 1440 de large.
