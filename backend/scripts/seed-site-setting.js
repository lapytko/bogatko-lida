const siteSetting = await strapi.db.query('api::site-setting.site-setting').create({
  data: {
    studioName: 'Студия Екатерины Богатко',
    contact: {
      phone: '+375 29 851-67-56',
      address: 'г. Лида, ул. 7 Ноября, 8к1',
      openingHours: 'Вт–Сб 11:00–20:00',
      coordinates: { lat: 53.892285, lng: 25.294299 },
      yandexMapsUrl: 'https://yandex.ru/maps/org/56931972974/',
      email: 'ekaterina.bogatko@example.com'
    },
    socialLinks: {
      telegramUrl: 'https://t.me/katja_lami',
      instagramUrl: 'https://www.instagram.com/ekarerina_bogatko_pm',
      whatsappUrl: 'https://wa.me/375298516756',
      viberUrl: 'viber://chat?number=%2B375298516756'
    },
    copyrightText: '© 2026 Студия Екатерины Богатко. Все права защищены.',
    seo: {
      metaTitle: 'Студия перманентного макияжа Екатерины Богатко, Лида',
      metaDescription: 'Брови, губы, веки и исправление старого татуажа. Мастер-инструктор Екатерина. Бесплатная консультация и эскиз.',
      noIndex: false
    },
    publishedAt: new Date().toISOString()
  }
});
console.log('Site Setting created:', siteSetting.id);