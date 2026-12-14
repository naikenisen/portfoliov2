# Portfolio d'Isen Naiken

Site statique (HTML, CSS, JavaScript natifs, sans dépendance ni étape de build) qui présente
les travaux de recherche, les publications, l'offre de conseil en IA, Nexomedis, la Revue de
l'IA en Santé et le parcours d'Isen Naiken.

## Lancer en local

Les modules JavaScript (`type="module"`) ne se chargent pas depuis `file://` : servez le dossier.

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Structure

```
index.html                     Contenu de toutes les sections
assets/
  img/                         Photos et captures (optimisées pour le web)
  css/
    main.css                   Point d'entrée : importe les autres fichiers dans l'ordre
    tokens.css                 Couleurs, typographie, espacements (variables CSS)
    base.css                   Reset, éléments HTML, utilitaires
    layout.css                 Conteneur, en-tête, sections, grilles, pied de page
    components.css             Boutons, étiquettes, puces, listes réglées et datées
    sections/                  Un fichier par section de la page
  js/
    main.js                    Point d'entrée : initialise les modules
    works-filter.js            Filtre du catalogue de travaux
    readiness-test.js          Test « Votre projet est-il prêt ? » (verdict GO / NO GO)
documents/                     Sources privées (CV, présentation) : ignoré par git
```

## Conventions

- **Classes CSS** en BEM : `bloc`, `bloc__element`, `bloc--variante` (ex. `work`, `work__title`, `work--key`).
- **Comportements JavaScript** branchés sur des attributs `data-*` (ex. `data-works`, `data-readiness`),
  jamais sur les classes de style : on peut restyler sans casser le JS.
- **Couleurs** : toujours via les variables de `tokens.css`. La palette vient de la coloration H&E
  (hématoxyline pour l'encre et le GO, éosine pour l'accent et le NO GO).
- **Typographie** : une seule famille, Archivo ; la hiérarchie passe par l'axe de largeur (`wdth`).

## Modifier le contenu

- **Ajouter un travail** : copier un `<li class="work">` dans la section `#travaux` et renseigner
  `data-categories` avec une ou plusieurs catégories du filtre (`image`, `bio`, `llm`, `decision`, `hopital`).
  Ajouter `work--key` pour le signaler comme travail phare.
- **Ajouter une publication** : la sélection est dans `.pubs`, la liste complète dans `.pubs-all`.
  Penser à mettre à jour le compteur dans le bandeau `.record`.
- **Modifier le test** : les questions et prestations associées sont dans `QUESTIONS`
  (`assets/js/readiness-test.js`) ; les noms des boutons radio du HTML doivent correspondre aux clés.

## Publier

Le dossier peut être servi tel quel par n'importe quel hébergeur statique
(GitHub Pages, Netlify, serveur web). Le dossier `documents/` n'est pas versionné.
