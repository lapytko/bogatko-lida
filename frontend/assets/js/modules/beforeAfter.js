// Single implementation of the before/after switcher (drag + tab clicks).
// Works list: from CMS (data.portfolio, status 'ok') or from static data-attributes on .vkl buttons.
export function initBeforeAfter(data) {
  const shtorka = document.getElementById('shtorka');
  if (!shtorka) return;

  const dopo = shtorka.querySelector('.do');
  const posle = shtorka.querySelector('.posle');
  const podp = document.getElementById('ba-podp');
  const ruchka = shtorka.querySelector('.ruchka');
  const tabs = document.querySelectorAll('.vkl button');

  // Build works[]: prefer CMS portfolio; else static data-attributes.
  let works = [];
  const status = data && data.status && data.status.portfolio;
  if (status === 'ok' && Array.isArray(data.portfolio) && data.portfolio.length) {
    works = data.portfolio.map(w => ({ a: w.before, b: w.after, t: w.description || '' }));
  } else if (tabs.length) {
    works = [...tabs].map(b => ({
      a: b.dataset.before || '',
      b: b.dataset.after || '',
      t: b.dataset.caption || ''
    }));
  }

  function setX(p) {
    p = Math.max(4, Math.min(96, p));
    shtorka.style.setProperty('--x', p + '%');
    if (ruchka) ruchka.setAttribute('aria-valuenow', Math.round(p));
  }

  function poX(cx) {
    const r = shtorka.getBoundingClientRect();
    setX((cx - r.left) / r.width * 100);
  }

  let tyanu = false;
  shtorka.addEventListener('pointerdown', (ev) => {
    tyanu = true;
    shtorka.setPointerCapture(ev.pointerId);
    poX(ev.clientX);
  });
  shtorka.addEventListener('pointermove', (ev) => { if (tyanu) poX(ev.clientX); });
  shtorka.addEventListener('pointerup', () => { tyanu = false; });
  shtorka.addEventListener('pointercancel', () => { tyanu = false; });

  if (ruchka) {
    ruchka.addEventListener('keydown', (ev) => {
      const cur = parseFloat(getComputedStyle(shtorka).getPropertyValue('--x')) || 50;
      if (ev.key === 'ArrowLeft') { setX(cur - 5); ev.preventDefault(); }
      if (ev.key === 'ArrowRight') { setX(cur + 5); ev.preventDefault(); }
    });
  }

  function show(i) {
    const w = works[i];
    if (!w) return;
    if (dopo && w.a) { dopo.src = w.a; dopo.alt = 'Было: ' + (w.t || ''); }
    if (posle && w.b) { posle.src = w.b; posle.alt = 'Стало: ' + (w.t || ''); }
    if (podp) podp.textContent = w.t || '';
    setX(50);
  }

  tabs.forEach((b) => {
    b.addEventListener('click', () => {
      tabs.forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
      show(+b.dataset.i);
    });
  });

  // initial state from first work (render already set it, but ensure consistency)
  if (works.length && tabs[0]) tabs[0].setAttribute('aria-selected', 'true');
}