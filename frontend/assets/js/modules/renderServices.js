import { esc, rich, inline } from './safe.js';
import { altFromMedia } from './seo.js';

export function renderServices(data) {
  const section = document.querySelector('section#ceny .ob');
  if (!section) return;

  const services = data.services;
  if (!services || !services.length) return;

  const titles = data.sectionTitles || {};

  // Section eyebrow
  const zag = section.querySelector('.zag');
  if (zag) {
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.servicesTitle) {
      nadp.textContent = titles.servicesTitle;
    }
  }

  // Section heading with [[...]] -> <em>
  if (zag && titles.servicesHeading) {
    const h2 = zag.querySelector('h2');
    if (h2) h2.innerHTML = inline(titles.servicesHeading);
  }

  // Section subtitle
  if (zag && titles.servicesSubtitle) {
    const mut = zag.querySelector('.mut');
    if (mut) mut.innerHTML = rich(titles.servicesSubtitle);
  }

  // Services list
  const container = section.querySelector('.zony');
  if (!container) return;

  container.innerHTML = services.map((svc, i) => `
    <article class="zona rv" style="animation-delay: ${i * 100}ms">
      <img src="${esc(svc.image)}" alt="${esc(svc.imageAlt || svc.name + ': работа Екатерины')}" width="800" height="600" loading="lazy">
      <div class="vn">
        <div class="verh"><h3>${esc(svc.name)}</h3><span class="cena">${esc(svc.priceLabel)}</span></div>
        <p>${rich(svc.description)}</p>
        <label><input type="checkbox" data-cena="${esc(svc.price)}" data-imya="${esc(svc.name)}">Добавить в запрос</label>
      </div>
    </article>
  `).join('');

  // Price note (primech)
  const primech = section.querySelector('.primech');
  if (primech && titles.servicesNote) {
    primech.innerHTML = rich(titles.servicesNote);
  }
}