import { initWorksFilter } from './works-filter.js';
import { initReadinessTest } from './readiness-test.js';

initWorksFilter(document.querySelector('[data-works]'));
initReadinessTest(document.querySelector('[data-readiness]'));
