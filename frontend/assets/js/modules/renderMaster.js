export function renderMaster(data) {
  const section = document.querySelector('section.svet#master .ob.master');
  if (!section) return;

  const master = data.master;
  if (!master) return;

  const img = section.querySelector('figure.rv img');
  if (img && master.image) {
    img.src = master.image;
    img.alt = master.name;
  }

  const nameEl = section.querySelector('h2');
  if (nameEl && master.name) {
    nameEl.innerHTML = `${master.name}, <em>${master.title}</em>`;
  }

  const descEl = section.querySelector('.mut');
  if (descEl && master.description) {
    descEl.textContent = master.description;
  }

  const quoteEl = section.querySelector('.citata');
  if (quoteEl && master.quote) {
    quoteEl.innerHTML = `${master.quote}<br><span class="melko" style="font-family:'Js';font-style:normal">${master.quoteAuthor}</span>`;
  }

  const benefitsList = section.querySelector('ul');
  if (benefitsList && master.benefits) {
    benefitsList.innerHTML = master.benefits.map(b => `
      <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>${b.text}</span></li>
    `).join('');
  }
}