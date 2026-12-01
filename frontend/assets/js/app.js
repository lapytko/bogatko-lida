import { loadData } from './modules/data.js';
import { initObserver } from './modules/observer.js';
import { initBeforeAfter } from './modules/beforeAfter.js';
import { initCalculator } from './modules/calculator.js';

async function init() {
  const loadingOverlay = document.getElementById('loading-overlay');
  if (loadingOverlay) loadingOverlay.style.display = 'flex';

  try {
    const data = await loadData();
    window.siteData = data;

    // Initialize interactive features with CMS data
    initObserver();
    initBeforeAfter(data);
    initCalculator(data);

  } catch (err) {
    console.error('[App] Initialization failed:', err);
    document.body.classList.add('api-error');
  } finally {
    if (loadingOverlay) loadingOverlay.style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', init);
