# Site vitrine MOS Maîtrise d'œuvre — version GitHub + Pages CMS

Le site est hébergé gratuitement par GitHub Pages et se modifie dans le navigateur avec Pages CMS (https://app.pagescms.org).
Chaque personne qui modifie le site a son propre compte GitHub (gratuit).

Site de test : https://chassangp33-hash.github.io/mos-site/

## Donner l'accès à Méthy (une seule fois)
1. Méthy crée un compte gratuit sur https://github.com/signup et envoie son nom d'utilisateur.
2. Pauline va dans le dépôt › Settings › Collaborators › « Add people », saisit ce nom et valide.
3. Méthy accepte l'invitation reçue par e-mail.

## Modifier le site
1. Aller sur https://app.pagescms.org et cliquer sur « Sign in with GitHub ».
2. Choisir le dépôt « mos-site ». La première fois, Pages CMS demande l'autorisation d'accéder à GitHub : accepter.
3. Dans le menu de gauche : Accueil, Projets, Pages, Réglages du site.
4. Modifier les champs, ajouter une photo avec le bouton d'image, puis cliquer sur « Save ».
5. Le site en ligne se met à jour tout seul en 1 à 2 minutes.

## Ajouter un projet
Projets › « Add an entry » en bas de la liste. Glisser les projets pour changer leur ordre.
Cocher « Afficher aussi sur la page ERP » pour qu'il apparaisse sur la page ERP.
La page Missions range les projets selon leur champ « Mission ».

## Design (couleurs, polices, tailles)
Rubrique « Design » : palette toute prête ou « Mes couleurs » (codes #RRGGBB), police du texte et des titres, taille du texte, des titres et du logo, couleur de fond de chaque bloc.

## Pendant le développement
« Masquer le site de Google » est coché : le site n'apparaît pas dans les moteurs de recherche.
À décocher au moment de la vraie mise en ligne.

## Structure (pour un développeur)
Jekyll : `_data/*.yml` (contenus), `_layouts/default.html` (en-tête, menu, pied de page), pages `*.html`,
`site.css`, `site.js`, `img/`, `fonts/`. Configuration de l'éditeur : `.pages.yml`.

## À deux en même temps
Chacun peut modifier en même temps. Éviter seulement de modifier la même rubrique au même moment : le dernier « Save » l'emporte sur cette rubrique.
