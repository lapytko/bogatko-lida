export function renderGallery(data) {
  const section = document.querySelector('section .galereya');
  if (!section) return;

  const gallery = data.gallery;
  if (!gallery || !gallery.length) return;

  section.innerHTML = gallery.map(item => `
    <figure class="${item.className} rv"><img src="${item.src}" alt="${item.alt}" width="600" height="${item.className === 'v2' ? '900' : item.className === 'h2' ? '440' : '440'}" loading="lazy"></figure>
  `).join('');
}