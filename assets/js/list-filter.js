/**
 * Filtre générique de liste par catégorie.
 *
 * Balisage attendu dans `root` ([data-filter-list]) :
 *   - des boutons [data-filter="<catégorie>|all"] avec aria-pressed ;
 *   - des éléments [data-categories="cat1 cat2"] à afficher ou masquer ;
 *   - un message [data-filter-empty] affiché quand rien ne correspond.
 */
export function initListFilter(root) {
  if (!root) return;

  const buttons = root.querySelectorAll('[data-filter]');
  const items = root.querySelectorAll('[data-categories]');
  const empty = root.querySelector('[data-filter-empty]');

  function apply(filter) {
    let visible = 0;
    for (const item of items) {
      const match = filter === 'all' || item.dataset.categories.split(' ').includes(filter);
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
