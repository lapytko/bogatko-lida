import { initObserver } from './modules/observer.js';
import { initBeforeAfter } from './modules/beforeAfter.js';
import { initCalculator } from './modules/calculator.js';
import { data } from './modules/data.js';

document.addEventListener('DOMContentLoaded', () => {
  initObserver();
  initBeforeAfter(data);
  initCalculator(data);
});