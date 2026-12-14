// Point d'entrée commun : chaque module ne s'active que si son balisage est présent sur la page.
import { initScrollProgress, initTableOfContents } from './navigation.js';
import { initListFilter } from './list-filter.js';
import { initReadinessTest } from './readiness-test.js';

initScrollProgress(document.querySelector('[data-scroll-progress]'));
initTableOfContents(document.querySelector('[data-toc]'));
initListFilter(document.querySelector('[data-filter-list]'));
initReadinessTest(document.querySelector('[data-readiness]'));
