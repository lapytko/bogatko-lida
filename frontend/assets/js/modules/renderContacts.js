export function renderContacts(data) {
  const section = document.querySelector('section#kontakty .ob.gde');
  if (!section) return;

  const contacts = data.contacts;
  if (!contacts) return;

  const addressEl = section.querySelector('h2');
  if (addressEl && contacts.address) {
    addressEl.textContent = contacts.address;
  }

  const listItems = section.querySelectorAll('ul li');
  const info = [
    { icon: 'bus', text: contacts.stopName },
    { icon: 'parking', text: contacts.parking },
    { icon: 'clock', text: contacts.hours }
  ];
  listItems.forEach((li, i) => {
    if (info[i]) {
      const span = li.querySelector('span');
      if (span) span.textContent = info[i].text;
    }
  });

  const mapBtn = section.querySelector('.knopki .btn');
  if (mapBtn && contacts.yandexMapsUrl) {
    mapBtn.href = contacts.yandexMapsUrl;
  }

  const socialContainer = section.querySelector('.svyaz');
  if (socialContainer && contacts.social) {
    socialContainer.innerHTML = `
      <a href="${contacts.social.telegram}" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.03.94l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/></svg>Telegram</span><small>@katja_lami</small></a>
      <a href="${contacts.social.whatsapp}" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>WhatsApp</span><small>${contacts.phone}</small></a>
      <a href="${contacts.social.viber}" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>Viber</span><small>${contacts.phone}</small></a>
      <a href="tel:${contacts.phone.replace(/\D/g, '')}"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Позвонить</span><small>${contacts.phone}</small></a>
      <a href="${contacts.social.instagram}" target="_blank" rel="noopener"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>Instagram</span><small>@ekarerina_bogatko_pm</small></a>
    `;
  }
}