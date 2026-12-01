export function renderFooter(data) {
  const footer = document.querySelector('footer.podval .ob');
  if (!footer) return;

  const footerData = data.footer;
  if (!footerData) return;

  const logo = footer.querySelector('.znak');
  if (logo) {
    logo.innerHTML = `<b>${footerData.studioName}</b><span>${footerData.tagline}</span>`;
  }

  const copyright = footer.querySelector('.melko.mut');
  if (copyright && footerData.copyright) {
    copyright.textContent = footerData.copyright;
  }

  const bottomBtn = document.querySelector('.niz .btn');
  if (bottomBtn && data.tg) {
    bottomBtn.href = data.tg;
  }
}