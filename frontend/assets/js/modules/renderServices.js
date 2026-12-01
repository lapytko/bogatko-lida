export function renderServices(data) {
  const section = document.querySelector('section#ceny .ob');
  if (!section) return;

  const services = data.services;
  if (!services || !services.length) return;

  const titles = data.sectionTitles || {};
  const zag = section.querySelector('.zag');
  if (zag) {
    const h2 = zag.querySelector('h2');
    if (h2 && titles.servicesTitle) {
      h2.innerHTML = `Отметьте, что хотите, и&nbsp;отправьте <em>одним сообщением</em>`;
    }
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.servicesTitle) {
      nadp.textContent = titles.servicesTitle;
    }
  }

  const container = section.querySelector('.zony');
  if (!container) return;

  container.innerHTML = services.map((svc, i) => `
    <article class="zona rv" style="animation-delay: ${i * 100}ms">
      <img src="${svc.image}" alt="${svc.name}: работа Екатерины" width="800" height="600" loading="lazy">
      <div class="vn">
        <div class="verh"><h3>${svc.name}</h3><span class="cena">${svc.priceLabel}</span></div>
        <p>${svc.description}</p>
        <label><input type="checkbox" data-cena="${svc.price}" data-imya="${svc.name}">Добавить в запрос</label>
      </div>
    </article>
  `).join('');

  const priceBar = document.querySelector('.polosa .ob');
  if (priceBar) {
    priceBar.innerHTML = services.slice(0, 4).map(svc => `
      <div><b>${svc.priceLabel}</b><span>${svc.name.toLowerCase()}</span></div>
    `).join('') + '<div><b>0 Br</b><span>консультация и эскиз</span></div>';
  }
}