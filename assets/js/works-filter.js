/**
 * Filtre du catalogue de travaux.
 *
 * Balisage attendu dans `root` :
 *   - des boutons [data-filter="<catégorie>|all"] avec aria-pressed ;
 *   - des éléments [data-categories="cat1 cat2"] à afficher ou masquer ;
 *   - un message [data-works-empty] affiché quand rien ne correspond.
 */
export function initWorksFilter(root) {
  if (!root) return;

  const buttons = root.querySelectorAll('[data-filter]');
  const items = root.querySelectorAll('[data-categories]');
  const empty = root.querySelector('[data-works-empty]');

  function apply(filter) {
    let visible = 0;
    for (const item of items) {
      const categories = item.dataset.categories.split(' ');
      const match = filter === 'all' || categories.includes(filter);
      item.hidden = !match;
      if (match) visible += 1;
    }
    if (empty) empty.hidden = visible > 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const other of buttons) {
        other.setAttribute('aria-pressed', String(other === button));
      }
      apply(button.dataset.filter);
    });
  }
}
