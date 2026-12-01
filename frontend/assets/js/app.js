import { loadData } from './modules/data.js';
import { initObserver } from './modules/observer.js';
import { initBeforeAfter } from './modules/beforeAfter.js';
import { initCalculator } from './modules/calculator.js';
import { renderHeader } from './modules/renderHeader.js';
import { renderHero } from './modules/renderHero.js';
import { renderServices } from './modules/renderServices.js';
import { renderPortfolio } from './modules/renderPortfolio.js';
import { renderGallery } from './modules/renderGallery.js';
import { renderMaster } from './modules/renderMaster.js';
import { renderReviews } from './modules/renderReviews.js';
import { renderTraining } from './modules/renderTraining.js';
import { renderFAQ } from './modules/renderFAQ.js';
import { renderContacts } from './modules/renderContacts.js';
import { renderFooter } from './modules/renderFooter.js';
import { updateMetaFromCMS } from './modules/seo.js';

function safe(name, fn) {
  try { fn(); } catch (err) { console.error(`[App] Section "${name}" failed:`, err); }
}

async function init() {
  const overlay = document.getElementById('loading-overlay');
  // Show overlay only if loading takes longer than 400ms (non-blocking).
  const showTimer = setTimeout(() => { if (overlay) overlay.style.display = 'flex'; }, 400);
  const forceHide = setTimeout(() => { if (overlay) overlay.style.display = 'none'; }, 3000);

  try {
    const result = await loadData();
    window.siteData = result; // { status, data, errors }
    const { status, data } = result;

    // Render each section only when its source is 'ok'; 'empty'/'error' leaves static HTML.
    safe('header', () => status.siteSettings === 'ok' && renderHeader(data));
    safe('hero', () => status.hero === 'ok' && renderHero(data));
    safe('services', () => status.services === 'ok' && renderServices(data));
    safe('portfolio', () => status.portfolio === 'ok' && renderPortfolio(data));
    safe('gallery', () => status.gallery === 'ok' && renderGallery(data));
    safe('master', () => status.master === 'ok' && renderMaster(data));
    safe('reviews', () => status.reviews === 'ok' && renderReviews(data));
    safe('training', () => status.training === 'ok' && renderTraining(data));
    safe('faq', () => status.faqs === 'ok' && renderFAQ(data));
    safe('contacts', () => status.siteSettings === 'ok' && renderContacts(data));
    safe('footer', () => status.siteSettings === 'ok' && renderFooter(data));

    // Update meta tags, OG, structured data from CMS
    safe('seo', () => updateMetaFromCMS(data));

    // Interactive features after render so they see new DOM.
    safe('observer', () => initObserver());
    safe('beforeAfter', () => initBeforeAfter(data));
    safe('calculator', () => initCalculator(data));
  } catch (err) {
    console.error('[App] Initialization failed:', err);
    document.body.classList.add('api-error');
  } finally {
    clearTimeout(showTimer);
    clearTimeout(forceHide);
    if (overlay) overlay.style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', init);