export function renderReviews(data) {
  const section = document.querySelector('section#otzyvy .ob');
  if (!section) return;

  const reviews = data.reviews;
  if (!reviews || !reviews.length) return;

  const titles = data.sectionTitles || {};
  const zag = section.querySelector('.zag');
  if (zag) {
    const h2 = zag.querySelector('h2');
    if (h2 && titles.reviewsTitle) {
      h2.innerHTML = `Что пишут <em>клиентки</em>`;
    }
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.reviewsTitle) {
      nadp.textContent = titles.reviewsTitle;
    }
  }

  const container = section.querySelector('.otzyvy');
  if (!container) return;

  container.innerHTML = reviews.map(review => `
    <figure class="otzyv rv">
      <div class="zv" aria-label="${review.rating} звёзд">
        ${Array.from({ length: 5 }, (_, i) => `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="${i < review.rating ? '' : 'opacity:0.3'}"><path d="M11.52 2.3a.53.53 0 0 1 .96 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.75a.53.53 0 0 1 .3.91l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 0 1.6-1.16z"/></svg>
        `).join('')}
      </div>
      <blockquote><p>${review.text}</p><footer>${review.author}, ${review.date}</footer></blockquote>
    </figure>
  `).join('');
}