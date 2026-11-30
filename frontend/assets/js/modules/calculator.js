export function initCalculator(data) {
  const boxes = document.querySelectorAll('.zona input');
  const itog = document.getElementById('itog');
  const spisok = document.getElementById('spisok');
  const wa = document.getElementById('wa');
  const tg = document.getElementById('tg');

  function tekst(names) {
    return 'Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию' +
      (names.length ? ': ' + names.join(', ').toLowerCase() : '') +
      '. Когда есть свободное время?';
  }

  function obnovit() {
    let sum = 0;
    const names = [];
    boxes.forEach((b) => {
      if (b.checked) {
        sum += +b.dataset.cena;
        names.push(b.dataset.imya);
      }
    });
    itog.textContent = names.length ? 'от ' + sum + ' Br' : '0 Br';
    spisok.textContent = names.length
      ? names.join(' + ')
      : 'Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.';
    const t = tekst(names);
    wa.href = data.wa + '?text=' + encodeURIComponent(t);
    tg.dataset.t = t;
  }

  boxes.forEach((b) => b.addEventListener('change', obnovit));

  tg.addEventListener('click', () => {
    try {
      navigator.clipboard && navigator.clipboard.writeText(tg.dataset.t);
    } catch (e) {
      // ignore
    }
  });

  obnovit();
}