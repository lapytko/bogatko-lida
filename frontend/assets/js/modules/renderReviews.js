import { esc, inline, rich } from './safe.js';

function year(date) {
  if (!date) return '';
  const d = String(date);
  return d.length >= 4 ? d.slice(0, 4) : d;
}

export function renderReviews(data) {
  const section = document.querySelector('section#otzyvy .ob');
  if (!section) return;

  const reviews = data.reviews;
  if (!reviews || !reviews.length) return;

  const titles = data.sectionTitles || {};
  const hero = data.hero || {};

  const zag = section.querySelector('.zag');
  if (zag) {
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.reviewsTitle) {
      nadp.textContent = titles.reviewsTitle;
    }

    // Section heading with [[...]] -> <em>
    if (titles.reviewsHeading) {
      const h2 = zag.querySelector('h2');
      if (h2) h2.innerHTML = inline(titles.reviewsHeading);
    }

    // Rating display: "4,7" and "10 оценок на Яндекс Картах"
    const reiting = zag.querySelector('.reiting');
    if (reiting && (hero.rating || hero.ratingCount)) {
      const r = hero.rating ?? 4.7;
      const c = hero.ratingCount ?? 10;
      const label = hero.ratingLabel || 'оценок на Яндекс Картах';
      reiting.innerHTML = `<b>${r.toFixed(1).replace('.', ',')}</b><span class="mut">${c} ${esc(label).replace(' ', '<br>')}</span>`;
    }
  }

  const container = section.querySelector('.otzyvy');
  if (!container) return;

  container.innerHTML = reviews.map(review => `
    <figure class="otzyv rv">
      <div class="zv" aria-label="${esc(review.rating)} звёзд">
        ${Array.from({ length: 5 }, (_, i) => `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="${i < review.rating ? '' : 'opacity:0.3'}"><path d="M11.52 2.3a.53.53 0 0 1 .96 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.75a.53.53 0 0 1 .3.91l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 1 1.6-1.16z"/></svg>
        `).join('')}
      </div>
      <blockquote><p>${esc(review.text)}</p><footer>${esc(review.author)}, ${esc(year(review.date))}</footer></blockquote>
    </figure>
  `).join('');
}