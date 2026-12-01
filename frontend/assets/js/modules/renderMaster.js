import { esc, rich, inline } from './safe.js';

export function renderMaster(data) {
  const section = document.querySelector('section.svet#master .ob.master');
  if (!section) return;

  const master = data.master;
  if (!master) return;

  const img = section.querySelector('figure.rv img');
  if (img && master.image) {
    img.src = master.image;
    img.alt = master.imageAlt || master.name || '';
  }

  // Heading with role: "Екатерина, <em>мастер-инструктор</em>"
  const nameEl = section.querySelector('h2');
  if (nameEl && master.name) {
    const role = master.role || '';
    nameEl.innerHTML = role ? `${esc(master.name)}, ${inline(role)}` : esc(master.name);
  }

  const descEl = section.querySelector('.mut');
  if (descEl && master.description) {
    descEl.innerHTML = rich(master.description);
  }

  const quoteEl = section.querySelector('.citata');
  if (quoteEl && master.quote) {
    const author = master.quoteAuthor || '';
    quoteEl.innerHTML = `${esc(master.quote)}<br><span class="melko" style="font-family:'Js';font-style:normal">${esc(author)}</span>`;
  }

  const benefitsList = section.querySelector('ul');
  if (benefitsList && Array.isArray(master.benefits) && master.benefits.length) {
    benefitsList.innerHTML = master.benefits.map(b => `
      <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>${esc(b.text || b.title || '')}</span></li>
    `).join('');
  }
}