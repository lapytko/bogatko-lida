import { esc } from './safe.js';

export function renderHeader(data) {
  const header = document.querySelector('header.shapka .ob');
  if (!header) return;

  // Stage 5: only logo (studioName) + CTA (telegram). Nav is left static (stage 7).
  const logo = header.querySelector('.znak');
  if (logo && data.footer && data.footer.studioName) {
    logo.innerHTML = `<b>${esc(data.footer.studioName)}</b><span>${esc(data.footer.tagline || '')}</span>`;
  }

  const ctaBtn = header.querySelector('.btn');
  if (ctaBtn && data.tg) {
    ctaBtn.href = data.tg;
  }
}