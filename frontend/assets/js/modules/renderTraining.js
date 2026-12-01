import { esc, inline, rich } from './safe.js';

export function renderTraining(data) {
  const section = document.querySelector('section.svet#obuchenie .ob');
  if (!section) return;

  const training = data.training;
  if (!training || !training.length) return;

  const titles = data.sectionTitles || {};

  const zag = section.querySelector('.zag');
  if (zag) {
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.trainingTitle) {
      nadp.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.92a1 1 0 0 0-.02-1.84l-8.57-3.9a2 2 0 0 0-1.66 0l-8.57 3.9a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>${esc(titles.trainingTitle)}`;
    }

    // Section heading with [[...]] -> <em>
    if (titles.trainingHeading) {
      const h2 = zag.querySelector('h2');
      if (h2) h2.innerHTML = inline(titles.trainingHeading);
    }

    // Section subtitle
    if (titles.trainingSubtitle) {
      const mut = zag.querySelector('.mut');
      if (mut) mut.innerHTML = rich(titles.trainingSubtitle);
    }
  }

  const container = section.querySelector('.kursy');
  if (!container) return;

  container.innerHTML = training.map(course => `
    <article class="kurs rv">
      <h3>${esc(course.title)}</h3>
      <p class="kogo">${esc(course.subtitle)}</p>
      <ul>
        ${(course.program || []).map(item => `
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>${esc(item)}</span></li>
        `).join('')}
      </ul>
    </article>
  `).join('');

  const bottom = section.querySelector('.kursy-niz');
  if (bottom && data.tg) {
    const btn = bottom.querySelector('.btn');
    if (btn) btn.href = data.tg;
  }
}