import { esc } from './safe.js';

// Temporary layout fallback until stage 6 adds gallery-image.layout.
// Positions 1 and 4 -> v2, position 5 -> h2 (per current index.html template).
function layoutClass(item, i) {
  if (item.layout === 'tall') return 'v2';
  if (item.layout === 'wide') return 'h2';
  if (item.layout === 'default') return '';
  // TODO(stage 6): remove positional fallback once layout is always present
  if (i === 0 || i === 3) return 'v2';
  if (i === 4) return 'h2';
  return '';
}

export function renderGallery(data) {
  const section = document.querySelector('section .galereya');
  if (!section) return;

  const gallery = data.gallery;
  if (!gallery || !gallery.length) return;

  section.innerHTML = gallery.map((item, i) => {
    const cls = layoutClass(item, i);
    const h = cls === 'v2' ? '900' : '440';
    return `
    <figure class="${cls} rv"><img src="${esc(item.src)}" alt="${esc(item.alt)}" width="600" height="${h}" loading="lazy"></figure>
  `;
  }).join('');
}