# Portfolio d'Isen Naiken

Site statique (HTML, CSS, JavaScript natifs, sans dépendance ni étape de build) qui présente
les travaux de recherche, les publications, l'offre de conseil et de formation en IA, Nexomedis,
la Revue de l'IA en Santé et le parcours d'Isen Naiken.

## Lancer en local

Les modules JavaScript (`type="module"`) ne se chargent pas depuis `file://` : servez le dossier.

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
index.html                     Accueil : identité, accès au conseil, à la formation et à la recherche, engagements
consulting/index.html          isennaiken.fr/consulting : offre de conseil
formation/index.html           isennaiken.fr/formation : formations et sensibilisations
research/index.html            isennaiken.fr/research : publications et recherche
artworks/index.html            isennaiken.fr/artworks : peintures (hors navigation, lien discret en pied de page)
assets/
  img/                         Photos et captures (optimisées pour le web)
  css/
    main.css                   Styles communs (importe les fichiers ci-dessous dans l'ordre)
    tokens.css                 Couleurs, typographie, espacements ; couleur de rubrique via [data-section]
    base.css                   Reset, éléments HTML, utilitaires
    layout.css                 En-tête, gabarit des sous-pages, sommaire, sections, contact, pied de page
    components.css             Boutons, étiquettes, puces, listes réglées et datées
    motion.css                 Transitions entre pages et animations d'ouverture
    pages/home.css             Styles propres à l'accueil
    pages/consulting.css       Styles propres à la page Conseil
    pages/formation.css        Styles propres à la page Formation
    pages/research.css         Styles propres à la page Recherche
    pages/artworks.css         Styles propres à la page Peintures (salle sombre)
  js/
    motion-flag.js             Chargé dans <head> : active les animations avant le premier rendu
    main.js                    Point d'entrée : initialise les modules présents sur la page
    navigation.js              Barre de lecture et sommaire qui suit la section en cours
    list-filter.js             Filtre des publications par type
    gallery.js                 Peintures : apparition au défilement et visionneuse plein écran
documents/                     Sources privées (CV, présentation) : ignoré par git
```

Chaque page charge `main.css` puis sa feuille dans `pages/`. L'en-tête et le pied de page sont
répétés dans les cinq fichiers HTML (site statique sans étape de build) : une modification
de navigation se fait dans les cinq.

## Conventions

- **Classes CSS** en BEM : `bloc`, `bloc__element`, `bloc--variante` (ex. `door`, `door__name`, `door--research`).
- **Comportements JavaScript** branchés sur des attributs `data-*` (ex. `data-toc`, `data-filter-list`),
  jamais sur les classes de style.
- **Couleurs** : toujours via `tokens.css`. Palette HES : hématoxyline (encre) pour le conseil,
  éosine (rose) pour la recherche, safran pour la formation.
  `<body data-section="consulting|research|formation">` fixe la couleur de rubrique.
- **Typographie** : une seule famille, Archivo ; la hiérarchie passe par l'axe de largeur (`wdth`).
- **Animations** : `data-resolve` (titre qui s'élargit à l'ouverture), `data-enter` et
  `data-enter-index` (entrée décalée). Toutes respectent `prefers-reduced-motion`.

## Modifier le contenu

- **Ajouter une publication** (`research/index.html`) : copier un `<li class="pub">`, renseigner
  `data-categories` (`article`, `manuscrit`, `orale`, `poster`, `these`), puis mettre à jour
  les compteurs des boutons de filtre.
- **Ajouter un module de formation** (`formation/index.html`) : copier un `<li class="slide">` ;
  la variante fixe la couleur selon le public (`slide--all` safran, `slide--leaders` encre,
  `slide--academic` éosine). Ajouter aussi le module au catalogue JSON-LD de la page et mettre
  à jour le compteur de l'accueil.

- **Ajouter une peinture** (`artworks/index.html`) : exporter l'image dans `assets/img/artworks/`
  (`peinture-NN.jpg` en 1400 px et `peinture-NN-760.jpg` en 760 px), puis copier un `<li class="work">`
  en alternant `work--left` et `work--right`, et mettre à jour le compteur de l'ouverture.
  Les originaux en pleine résolution sont gardés dans `documents/artworks-originaux/`.

## Publier

Le dossier peut être servi tel quel par n'importe quel hébergeur statique
(GitHub Pages, Netlify, serveur web). Le dossier `documents/` n'est pas versionné.
