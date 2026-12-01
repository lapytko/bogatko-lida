export function renderHeader(data) {
  const header = document.querySelector('header.shapka .ob');
  if (!header) return;

  const logo = header.querySelector('.znak');
  if (logo && data.footer) {
    logo.innerHTML = `<b>${data.footer.studioName}</b><span>${data.footer.tagline}</span>`;
  }

  const nav = header.querySelector('.menu');
  if (nav && data.sectionTitles) {
    const titles = data.sectionTitles;
    const links = [
      { href: '#raboty', text: titles.portfolioTitle || 'Работы' },
      { href: '#ceny', text: titles.servicesTitle || 'Зоны и цены' },
      { href: '#master', text: 'О мастере' },
      { href: '#obuchenie', text: titles.trainingTitle || 'Обучение' },
      { href: '#kontakty', text: 'Контакты' }
    ];
    nav.innerHTML = links.map(l => `<a href="${l.href}">${l.text}</a>`).join('');
  }

  const ctaBtn = header.querySelector('.btn');
  if (ctaBtn && data.tg) {
    ctaBtn.href = data.tg;
  }
}