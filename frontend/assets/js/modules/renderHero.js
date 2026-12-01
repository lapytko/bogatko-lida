import { esc, inline, rich } from './safe.js';
import { altFromMedia } from './seo.js';

export function renderHero(data) {
  const section = document.querySelector('section.geroj .ob');
  if (!section) return;

  const hero = data.hero;
  if (!hero) return;

  // Eyebrow
  const eyebrowEl = section.querySelector('.geroj-txt .nadp');
  if (eyebrowEl && hero.heroEyebrow) {
    eyebrowEl.textContent = hero.heroEyebrow;
  }

  // Title with [[...]] -> <em> conversion
  const titleEl = section.querySelector('.geroj-txt h1');
  if (titleEl && hero.title) {
    titleEl.innerHTML = inline(hero.title);
  }

  // Description with **...** -> <b> conversion
  const descEl = section.querySelector('.geroj-txt .lead');
  if (descEl && hero.description) {
    descEl.innerHTML = inline(hero.description);
  }

  // Caption under master photo
  const captionEl = section.querySelector('.geroj-foto .podp');
  if (captionEl && hero.heroCaption) {
    captionEl.innerHTML = `<b>${esc('Екатерина')}</b>${esc(hero.heroCaption)}`;
  }

  // Rating facts: "4,7 · 10 оценок на Яндекс Картах"
  const factsEl = section.querySelector('.fakty');
  if (factsEl) {
    const ratingSpan = factsEl.querySelector('span:first-child');
    if (ratingSpan && (hero.rating || hero.ratingCount)) {
      const r = hero.rating ?? 4.7;
      const c = hero.ratingCount ?? 10;
      const label = hero.ratingLabel || 'оценок на Яндекс Картах';
      ratingSpan.innerHTML = `${esc('★')} ${r.toFixed(1).replace('.', ',')} · ${c} ${esc(label)}`;
    }
  }

  // Hero image with alt from CMS
  const imgEl = section.querySelector('.geroj-foto img');
  if (imgEl && hero.image) {
    imgEl.src = hero.image;
    const alt = altFromMedia(data.seo?.homepage?.heroImage || data.seo?.site?.heroImage, 'Екатерина, мастер перманентного макияжа');
    if (alt) imgEl.alt = alt;
  }

  // CTA button
  const ctaBtn = section.querySelector('.knopki .btn:first-child');
  if (ctaBtn && data.tg) {
    ctaBtn.href = data.tg;
  }

  // Price bar (.polosa) - rendered from hero.priceHighlights
  const polosa = document.querySelector('.polosa .ob');
  if (polosa && Array.isArray(hero.priceHighlights) && hero.priceHighlights.length) {
    polosa.innerHTML = hero.priceHighlights.map(ph => `
      <div><b>${esc(ph.value)}</b><span>${esc(ph.caption)}</span></div>
    `).join('');
  }
}