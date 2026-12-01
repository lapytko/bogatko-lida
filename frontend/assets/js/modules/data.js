import { loadAllData } from './api.js';
import { config } from './config.js';

const fallbackData = {
  wa: 'https://wa.me/375298516756',
  tg: 'https://t.me/katja_lami',
  hero: {
    title: 'Брови, губы и&nbsp;стрелки, которые <em>не&nbsp;нужно рисовать</em> по&nbsp;утрам',
    description: 'Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. <b>Консультация и эскиз бесплатно.</b>',
    image: config.fallbackImages.hero,
    masterName: 'Екатерина',
    masterDesc: 'Мастер-инструктор по перманенту и ламинированию',
    rating: 4.7,
    ratingCount: 10,
    facts: [
      { icon: 'star', text: '4,7 · 10 оценок на Яндекс Картах' },
      { icon: 'clock', text: 'Вт–Сб 11:00–20:00' },
      { icon: 'map', text: 'ул. 7 Ноября, 8к1' }
    ]
  },
  sectionTitles: {
    servicesTitle: 'Зоны и цены',
    portfolioTitle: 'Было / стало',
    galleryTitle: 'Галерея работ',
    reviewsTitle: 'Отзывы',
    trainingTitle: 'Обучение',
    faqTitle: 'Вопросы'
  },
  services: [
    { id: 1, name: 'Брови', price: 290, priceLabel: '290 Br', description: '<p>Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.</p>', image: config.fallbackImages.service, sortOrder: 0 },
    { id: 2, name: 'Губы', price: 290, priceLabel: '290 Br', description: '<p>Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.</p>', image: 'assets/images/z-guby.webp', sortOrder: 1 },
    { id: 3, name: 'Веки', price: 190, priceLabel: 'от 190 Br', description: '<p>Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.</p>', image: 'assets/images/z-veki.webp', sortOrder: 2 },
    { id: 4, name: 'Исправить старый татуаж', price: 260, priceLabel: 'от 260 Br', description: '<p>Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.</p>', image: 'assets/images/z-ispr.webp', sortOrder: 3 },
    { id: 5, name: 'Удаление татуажа', price: 80, priceLabel: '80 Br', description: '<p>Когда перекрыть нельзя: сначала выводим старый пигмент.</p>', image: 'assets/images/z-udal.webp', sortOrder: 4 },
    { id: 6, name: 'Ламинирование ресниц', price: 60, priceLabel: '60 Br', description: '<p>Изгиб и уход за ресницами без наращивания.</p>', image: 'assets/images/z-lami.webp', sortOrder: 5 }
  ],
  portfolio: [
    { id: 1, title: 'Перманент губ', category: 'Губы', before: 'assets/images/p29-do.webp', after: 'assets/images/p29-posle.webp', description: 'Бледный контур стал ровным и ярким.', sortOrder: 0 },
    { id: 2, title: 'Межресничка и стрелка', category: 'Веки', before: 'assets/images/p21-do.webp', after: 'assets/images/p21-posle.webp', description: 'Межресничка и стрелка с растушёвкой.', sortOrder: 1 },
    { id: 3, title: 'Исправление старой стрелки', category: 'Веки', before: 'assets/images/p25-do.webp', after: 'assets/images/p25-posle.webp', description: 'Синяя старая стрелка заменена на аккуратную новую.', sortOrder: 2 },
    { id: 4, title: 'Перекрытие серых бровей', category: 'Брови', before: 'assets/images/p26-do.webp', after: 'assets/images/p26-posle.webp', description: 'Серо-синие брови перекрыты тёплым оттенком.', sortOrder: 3 },
    { id: 5, title: 'Коррекция контура бровей', category: 'Брови', before: 'assets/images/p28-do.webp', after: 'assets/images/p28-posle.webp', description: 'Жёсткий контур бровей стал мягче и естественнее.', sortOrder: 4 }
  ],
  gallery: [
    { id: 1, src: 'assets/images/g1.webp', alt: 'Перманент губ, крупный план', className: 'v2' },
    { id: 2, src: 'assets/images/g2.webp', alt: 'Межресничка, крупный план', className: '' },
    { id: 3, src: 'assets/images/g3.webp', alt: 'Межресничка и ресницы, крупный план', className: '' },
    { id: 4, src: 'assets/images/g4.webp', alt: 'Стрелки и межресничка: три работы', className: 'v2' },
    { id: 5, src: 'assets/images/g5.webp', alt: 'Ламинирование ресниц', className: 'h2' }
  ],
  master: {
    image: config.fallbackImages.master,
    name: 'Екатерина',
    title: 'мастер-инструктор',
    description: 'Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.',
    quote: '«Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»',
    quoteAuthor: 'Ольга, отзыв на Яндекс Картах',
    benefits: [
      { icon: 'edit', text: 'Бесплатная консультация и эскиз' },
      { icon: 'check', text: 'Перекрытие синих, серых и цветных бровей' },
      { icon: 'check', text: 'Трихопигментация' },
      { icon: 'gift', text: 'Подарочные сертификаты на любую услугу' },
      { icon: 'card', text: 'Оплата картой или наличными' },
      { icon: 'wifi', text: 'Парковка рядом, Wi-Fi в студии' }
    ]
  },
  reviews: [
    { id: 1, author: 'Анна', text: 'Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!', rating: 5, date: '2024-01-15' },
    { id: 2, author: 'Мария', text: 'Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!', rating: 5, date: '2024-03-20' },
    { id: 3, author: 'Елена', text: 'Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.', rating: 5, date: '2024-05-10' },
    { id: 4, author: 'Ольга', text: 'Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!', rating: 5, date: '2023-11-05' }
  ],
  training: [
    {
      id: 1,
      title: 'Перманент с нуля',
      subtitle: 'Индивидуально, около месяца',
      description: '<p>Полный курс обучения перманентному макияжу с нуля.</p>',
      duration: 'около месяца',
      price: 450,
      program: [
        'Брови база: 4 дня погружения и неделя онлайн, 5 моделей',
        'Губы база: 2 дня, 3 модели',
        'Межресничка: 1 день интенсивной отработки',
        'Тест-драйв профессии: 5 часов, чтобы примерить её на себя'
      ]
    },
    {
      id: 2,
      title: 'Повышение по перманенту',
      subtitle: 'Для действующих мастеров',
      description: '<p>Мастер-классы для повышения квалификации.</p>',
      duration: '1 день',
      price: 600,
      program: [
        'МК «Штрих, схема, контур»: работа над ошибками на латексе',
        'МК брови, губы или глаза: 1 день, 1 модель',
        'МК «Возрастная кожа»',
        'МК «Перекрытие бровей»: работа с цветом'
      ]
    },
    {
      id: 3,
      title: 'Ламинирование и брови',
      subtitle: 'Дополнительный доход в прайс',
      description: '<p>Курсы по ламинированию ресниц и бровисту.</p>',
      duration: '1–3 дня',
      price: 500,
      program: [
        'Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня',
        'Бровист: экспресс за 1 день, 3 отработки',
        'МК по скорости и валикам'
      ]
    }
  ],
  contacts: {
    address: 'г. Лида, ул. 7 Ноября, 8к1',
    phone: '+375 29 851-67-56',
    email: 'ekaterina.bogatko@example.com',
    hours: 'Вт–Сб 11:00–20:00',
    coordinates: { lat: 53.892285, lng: 25.294299 },
    yandexMapsUrl: 'https://yandex.ru/maps/org/56931972974/',
    stopName: 'Остановка «Районная поликлиника», 244 м',
    parking: 'Рядом есть парковка',
    social: {
      telegram: 'https://t.me/katja_lami',
      instagram: 'https://www.instagram.com/ekarerina_bogatko_pm',
      whatsapp: 'https://wa.me/375298516756',
      viber: 'viber://chat?number=%2B375298516756'
    }
  },
  faqs: [
    { id: 1, question: 'Сколько стоит перманент бровей в Лиде?', answer: '<p>В студии Екатерины Богатко перманент бровей стоит 290 Br, губ 290 Br, век от 190 Br. Цены из карточки студии на Яндекс Картах, точную стоимость Екатерина назовёт на бесплатной консультации.</p>' },
    { id: 2, question: 'Можно ли исправить старый или неудачный татуаж?', answer: '<p>Да, это одна из главных специализаций студии: перекрытие синих, серых, зелёных и красных бровей и старых стрелок от 260 Br. Если перекрыть нельзя, сначала делают удаление (80 Br).</p>' },
    { id: 3, question: 'Консультация платная?', answer: '<p>Нет. Консультация и отрисовка эскиза бесплатные: и перед первым перманентом, и по исправлению старого.</p>' },
    { id: 4, question: 'Где находится студия и когда работает?', answer: '<p>Лида, улица 7 Ноября, 8к1, рядом остановка «Районная поликлиника». Работает со вторника по субботу с 11:00 до 20:00, по предварительной записи. Рядом есть парковка.</p>' },
    { id: 5, question: 'Как записаться?', answer: '<p>Напишите Екатерине в Telegram @katja_lami, в WhatsApp или Viber, или позвоните: +375 29 851-67-56.</p>' },
    { id: 6, question: 'Есть ли обучение перманенту?', answer: '<p>Да. Екатерина мастер-инструктор: курсы с нуля (брови, губы, межресничка), повышение квалификации, ламинирование ресниц и бровист. Курсы от 450 Br.</p>' }
  ],
  footer: {
    studioName: 'Студия Екатерины Богатко',
    tagline: 'Перманентный макияж · Лида',
    copyright: '© 2026 Студия Екатерины Богатко. Все права защищены.'
  }
};

function transformHomepage(data) {
  if (!data) return fallbackData.hero;
  const attrs = data.attributes || data;
  return {
    title: attrs.heroTitle || fallbackData.hero.title,
    description: attrs.heroDescription || fallbackData.hero.description,
    image: getImageUrl(attrs.heroImage) || fallbackData.hero.image,
    masterName: attrs.masterName || fallbackData.hero.masterName,
    masterDesc: attrs.masterDescription || fallbackData.hero.masterDesc,
    rating: attrs.rating ?? fallbackData.hero.rating,
    ratingCount: fallbackData.hero.ratingCount,
    facts: fallbackData.hero.facts
  };
}

function transformSiteSettings(data) {
  if (!data) return fallbackData.contacts;
  const attrs = data.attributes || data;
  const contact = attrs.contact || {};
  const social = attrs.socialLinks || {};
  return {
    address: contact.address || fallbackData.contacts.address,
    phone: contact.phone || fallbackData.contacts.phone,
    email: contact.email || fallbackData.contacts.email,
    hours: contact.openingHours || fallbackData.contacts.hours,
    coordinates: contact.coordinates || fallbackData.contacts.coordinates,
    yandexMapsUrl: contact.yandexMapsUrl || fallbackData.contacts.yandexMapsUrl,
    stopName: fallbackData.contacts.stopName,
    parking: fallbackData.contacts.parking,
    social: {
      telegram: social.telegramUrl || fallbackData.contacts.social.telegram,
      instagram: social.instagramUrl || fallbackData.contacts.social.instagram,
      whatsapp: social.whatsappUrl || fallbackData.contacts.social.whatsapp,
      viber: social.viberUrl || fallbackData.contacts.social.viber
    },
    studioName: attrs.studioName || fallbackData.footer.studioName,
    tagline: fallbackData.footer.tagline,
    copyright: attrs.copyrightText || fallbackData.footer.copyright
  };
}

function transformServices(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.services;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    return {
      id: item.id || i + 1,
      name: attrs.name || `Услуга ${i + 1}`,
      price: attrs.price ?? fallbackData.services[i]?.price ?? 0,
      priceLabel: attrs.priceLabel || `${attrs.price ?? 0} Br`,
      description: attrs.description || '',
      image: getImageUrl(attrs.image) || fallbackData.services[i]?.image || config.fallbackImages.service,
      sortOrder: attrs.sortOrder ?? i
    };
  }).sort((a, b) => a.sortOrder - b.sortOrder);
}

function transformPortfolio(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.portfolio;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    return {
      id: item.id || i + 1,
      title: attrs.title || `Работа ${i + 1}`,
      category: attrs.category || '',
      before: getImageUrl(attrs.beforeImage) || fallbackData.portfolio[i]?.before || config.fallbackImages.portfolio,
      after: getImageUrl(attrs.afterImage) || fallbackData.portfolio[i]?.after || config.fallbackImages.portfolio,
      description: attrs.description || '',
      sortOrder: attrs.sortOrder ?? i
    };
  }).sort((a, b) => a.sortOrder - b.sortOrder);
}

function transformGallery(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.gallery;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    return {
      id: item.id || i + 1,
      src: getImageUrl(attrs.image) || fallbackData.gallery[i]?.src || config.fallbackImages.gallery,
      alt: attrs.alt || `Фото ${i + 1}`,
      caption: attrs.caption || '',
      className: fallbackData.gallery[i]?.className || ''
    };
  }).sort((a, b) => (fallbackData.gallery.findIndex(g => g.id === a.id) - fallbackData.gallery.findIndex(g => g.id === b.id)));
}

function transformMaster(data) {
  if (!data) return fallbackData.master;
  const attrs = data.attributes || data;
  return {
    image: getImageUrl(attrs.masterImage) || fallbackData.master.image,
    name: attrs.masterName || fallbackData.master.name,
    title: fallbackData.master.title,
    description: attrs.masterDescription || fallbackData.master.description,
    quote: attrs.masterQuote || fallbackData.master.quote,
    quoteAuthor: fallbackData.master.quoteAuthor,
    benefits: fallbackData.master.benefits
  };
}

function transformReviews(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.reviews;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    return {
      id: item.id || i + 1,
      author: attrs.author || 'Клиент',
      text: attrs.reviewText || '',
      rating: attrs.rating ?? 5,
      date: attrs.reviewDate ? attrs.reviewDate.split('T')[0] : new Date().toISOString().split('T')[0]
    };
  }).sort((a, b) => new Date(b.date) - new Date(a.date));
}

function transformTraining(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.training;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    const program = attrs.program || [];
    return {
      id: item.id || i + 1,
      title: attrs.title || `Курс ${i + 1}`,
      subtitle: attrs.subtitle || '',
      description: attrs.description || '',
      duration: attrs.duration || '',
      price: attrs.price ?? 0,
      image: getImageUrl(attrs.image) || config.fallbackImages.training,
      program: Array.isArray(program) ? program.map(p => p.text || p.description || p).filter(Boolean) : fallbackData.training[i]?.program || []
    };
  }).sort((a, b) => fallbackData.training.findIndex(t => t.id === a.id) - fallbackData.training.findIndex(t => t.id === b.id));
}

function transformFaqs(data) {
  if (!Array.isArray(data) || data.length === 0) return fallbackData.faqs;
  return data.map((item, i) => {
    const attrs = item.attributes || item;
    return {
      id: item.id || i + 1,
      question: attrs.question || `Вопрос ${i + 1}`,
      answer: attrs.answer || '',
      sortOrder: attrs.sortOrder ?? i
    };
  }).sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function loadData() {
  const apiData = await loadAllData();

  return {
    wa: apiData.siteSettings?.attributes?.socialLinks?.whatsappUrl || fallbackData.wa,
    tg: apiData.siteSettings?.attributes?.socialLinks?.telegramUrl || fallbackData.tg,
    hero: transformHomepage(apiData.homepage),
    sectionTitles: apiData.homepage?.attributes?.sectionTitles || fallbackData.sectionTitles,
    services: transformServices(apiData.services),
    portfolio: transformPortfolio(apiData.portfolio),
    gallery: transformGallery(apiData.gallery),
    master: transformMaster(apiData.homepage),
    reviews: transformReviews(apiData.reviews),
    training: transformTraining(apiData.training),
    contacts: transformSiteSettings(apiData.siteSettings),
    faqs: transformFaqs(apiData.faqs),
    footer: {
      studioName: apiData.siteSettings?.attributes?.studioName || fallbackData.footer.studioName,
      tagline: fallbackData.footer.tagline,
      copyright: apiData.siteSettings?.attributes?.copyrightText || fallbackData.footer.copyright
    }
  };
}

function getImageUrl(media) {
  if (!media) return null;
  if (typeof media === 'string') return media;
  if (media.url) {
    const url = media.url.startsWith('http') ? media.url : `${config.apiBaseUrl.replace('/api', '')}${media.url}`;
    return url;
  }
  return null;
}

export { fallbackData, config };