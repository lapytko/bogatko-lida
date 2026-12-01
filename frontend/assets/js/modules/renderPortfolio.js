import { esc, inline, rich } from './safe.js';

// One tab per work (not per category). Click handling lives in beforeAfter.js (single implementation).
export function renderPortfolio(data) {
  const section = document.querySelector('section.svet#raboty .ob');
  if (!section) return;

  const portfolio = data.portfolio;
  if (!portfolio || !portfolio.length) return;

  const titles = data.sectionTitles || {};

  // Section eyebrow
  const zag = section.querySelector('.zag');
  if (zag) {
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.portfolioTitle) {
      nadp.textContent = titles.portfolioTitle;
    }
  }

  // Section heading with [[...]] -> <em>
  if (zag && titles.portfolioHeading) {
    const h2 = zag.querySelector('h2');
    if (h2) h2.innerHTML = inline(titles.portfolioHeading);
  }

  // Section subtitle
  if (zag && titles.portfolioSubtitle) {
    const mut = zag.querySelector('.mut');
    if (mut) mut.innerHTML = rich(titles.portfolioSubtitle);
  }

  const tabs = section.querySelector('.vkl');
  const shtorka = document.getElementById('shtorka');
  const podp = document.getElementById('ba-podp');
  if (!tabs || !shtorka || !podp) return;

  // tab label: tabLabel, else category if unique among works, else title
  const catCount = {};
  portfolio.forEach(p => { if (p.category) catCount[p.category] = (catCount[p.category] || 0) + 1; });
  const label = (w) => w.tabLabel || (w.category && catCount[w.category] === 1 ? w.category : (w.title || ''));

  tabs.innerHTML = portfolio.map((work, i) => `
    <button type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-i="${i}">${esc(label(work))}</button>
  `).join('');

  // initial work shown (click handling is in beforeAfter)
  const first = portfolio[0];
  const doImg = shtorka.querySelector('.do');
  const posleImg = shtorka.querySelector('.posle');
  if (doImg) { doImg.src = first.before; doImg.alt = 'Было: ' + (first.beforeAlt || first.description || ''); }
  if (posleImg) { posleImg.src = first.after; posleImg.alt = 'Стало: ' + (first.afterAlt || first.description || ''); }
  podp.textContent = first.description || '';
}