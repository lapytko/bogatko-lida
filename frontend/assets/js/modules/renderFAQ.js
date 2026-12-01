export function renderFAQ(data) {
  const section = document.querySelector('section.svet#voprosy .ob');
  if (!section) return;

  const faqs = data.faqs;
  if (!faqs || !faqs.length) return;

  const titles = data.sectionTitles || {};
  const zag = section.querySelector('.zag');
  if (zag) {
    const h2 = zag.querySelector('h2');
    if (h2) h2.innerHTML = `Коротко о&nbsp;главном`;
    const nadp = zag.querySelector('.nadp');
    if (nadp && titles.faqTitle) nadp.textContent = titles.faqTitle;
  }

  const container = section.querySelector('.voprosy');
  if (!container) return;

  container.innerHTML = faqs.map(faq => `
    <details>
      <summary>${faq.question}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></summary>
      ${faq.answer}
    </details>
  `).join('');
}