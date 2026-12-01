export function renderHero(data) {
  const section = document.querySelector('section.geroj .ob');
  if (!section) return;

  const hero = data.hero;
  if (!hero) return;

  const titleEl = section.querySelector('h1');
  if (titleEl && hero.title) {
    titleEl.innerHTML = hero.title;
  }

  const descEl = section.querySelector('.lead');
  if (descEl && hero.description) {
    descEl.innerHTML = hero.description;
  }

  const imgEl = section.querySelector('.geroj-foto img');
  if (imgEl && hero.image) {
    imgEl.src = hero.image;
    imgEl.alt = `Екатерина, мастер перманентного макияжа`;
  }

  const captionEl = section.querySelector('.podp');
  if (captionEl && hero.masterName) {
    captionEl.innerHTML = `<b>${hero.masterName}</b>${hero.masterDesc || 'Мастер-инструктор по перманенту и ламинированию'}`;
  }

  const factsEl = section.querySelector('.fakty');
  if (factsEl && hero.facts) {
    factsEl.innerHTML = hero.facts.map(f => `
      <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.52 2.3a.53.53 0 0 1 .96 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.75a.53.53 0 0 1 .3.91l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 0 1.6-1.16z"/></svg>${f.text}</span>
    `).join('');
  }

  const ctaBtn = section.querySelector('.knopki .btn:first-child');
  if (ctaBtn && data.tg) {
    ctaBtn.href = data.tg;
  }
}