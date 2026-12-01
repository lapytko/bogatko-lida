export function renderPortfolio(data) {
  const section = document.querySelector('section.svet#raboty .ob');
  if (!section) return;

  const portfolio = data.portfolio;
  if (!portfolio || !portfolio.length) return;

  const titles = data.sectionTitles || {};
  const zag = section.querySelector('.zag');
  if (zag) {
    const h2 = zag.querySelector('h2');
    if (h2 && titles.portfolioTitle) {
      h2.innerHTML = `Потяните шторку и&nbsp;сравните <em>сами</em>`;
    }
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.portfolioTitle) {
      nadp.textContent = titles.portfolioTitle;
    }
  }

  const tabs = section.querySelector('.vkl');
  const shtorka = document.getElementById('shtorka');
  const podp = document.getElementById('ba-podp');

  if (!tabs || !shtorka || !podp) return;

  const categories = [...new Set(portfolio.map(p => p.category).filter(Boolean))];
  const uniqueWorks = categories.map(cat => portfolio.find(p => p.category === cat)).filter(Boolean);

  if (uniqueWorks.length === 0) return;

  tabs.innerHTML = uniqueWorks.map((work, i) => `
    <button type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-i="${i}">${work.category}</button>
  `).join('');

  function updateWork(index) {
    const work = uniqueWorks[index];
    if (!work) return;

    const doImg = shtorka.querySelector('.do');
    const posleImg = shtorka.querySelector('.posle');

    if (doImg) {
      doImg.src = work.before;
      doImg.alt = 'Было: ' + work.description;
    }
    if (posleImg) {
      posleImg.src = work.after;
      posleImg.alt = 'Стало: ' + work.description;
    }
    podp.textContent = work.description;
  }

  tabs.querySelectorAll('button').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      tabs.querySelectorAll('button').forEach((b, j) => {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
      });
      updateWork(i);
      shtorka.style.setProperty('--x', '50%');
      const ruchka = shtorka.querySelector('.ruchka');
      if (ruchka) ruchka.setAttribute('aria-valuenow', '50');
    });
  });

  updateWork(0);
}