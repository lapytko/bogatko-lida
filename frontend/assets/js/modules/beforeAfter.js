export function initBeforeAfter(data) {
  const shtorka = document.getElementById('shtorka');
  if (!shtorka) return;

  const dopo = shtorka.querySelector('.do');
  const posle = shtorka.querySelector('.posle');
  const podp = document.getElementById('ba-podp');
  const ruchka = shtorka.querySelector('.ruchka');
  const tabs = document.querySelectorAll('.vkl button');

  function setX(p) {
    p = Math.max(4, Math.min(96, p));
    shtorka.style.setProperty('--x', p + '%');
    ruchka.setAttribute('aria-valuenow', Math.round(p));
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

  shtorka.addEventListener('pointermove', (ev) => {
    if (tyanu) poX(ev.clientX);
  });

  shtorka.addEventListener('pointerup', () => {
    tyanu = false;
  });

  shtorka.addEventListener('pointercancel', () => {
    tyanu = false;
  });

  ruchka.addEventListener('keydown', (ev) => {
    const cur = parseFloat(getComputedStyle(shtorka).getPropertyValue('--x')) || 50;
    if (ev.key === 'ArrowLeft') {
      setX(cur - 5);
      ev.preventDefault();
    }
    if (ev.key === 'ArrowRight') {
      setX(cur + 5);
      ev.preventDefault();
    }
  });

  tabs.forEach((b) => {
    b.addEventListener('click', () => {
      tabs.forEach((x) => {
        x.setAttribute('aria-selected', x === b ? 'true' : 'false');
      });
      const p = data.pary[+b.dataset.i];
      dopo.src = p.a;
      posle.src = p.b;
      dopo.alt = 'Было: ' + p.t;
      posle.alt = 'Стало: ' + p.t;
      podp.textContent = p.t;
      setX(50);
    });
  });
}