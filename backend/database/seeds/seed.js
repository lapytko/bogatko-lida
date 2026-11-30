module.exports = async ({ strapi }) => {
  console.log('🌱 Starting seed data...');

  // Helper to check if data exists
  const checkExists = async (uid) => {
    const count = await strapi.db.query(uid).count();
    return count > 0;
  };

  // ============================================================
  // SITE SETTINGS
  // ============================================================
  if (!(await checkExists('api::site-setting.site-setting'))) {
    await strapi.db.query('api::site-setting.site-setting').create({
      data: {
        studioName: 'Студия Екатерины Богатко',
        contact: {
          phone: '+375 29 851-67-56',
          address: 'г. Лида, ул. 7 Ноября, 8к1',
          openingHours: 'Вт–Сб 11:00–20:00',
          coordinates: {
            lat: 53.892285,
            lng: 25.294299
          },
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
    console.log('✅ Site Settings created');
  }

  // ============================================================
  // HOMEPAGE
  // ============================================================
  if (!(await checkExists('api::homepage.homepage'))) {
    await strapi.db.query('api::homepage.homepage').create({
      data: {
        heroTitle: 'Брови, губы и стрелки, которые не нужно рисовать по утрам',
        heroDescription: 'Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно.',
        heroButtons: [
          { label: 'Записаться на консультацию', url: 'https://t.me/katja_lami', variant: 'primary', openInNewTab: true },
          { label: 'Смотреть «было / стало»', url: '#raboty', variant: 'secondary', openInNewTab: false }
        ],
        rating: 4.7,
        masterName: 'Екатерина',
        masterDescription: 'Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.',
        masterQuote: '«Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»',
        benefits: [
          { title: 'Бесплатная консультация и эскиз', description: 'Перед любой процедурой', icon: null, sortOrder: 0 },
          { title: 'Перекрытие синих, серых и цветных бровей', description: 'Сложные случаи — наша специализация', icon: null, sortOrder: 1 },
          { title: 'Трихопигментация', description: 'Имитация волосков при выпадении', icon: null, sortOrder: 2 },
          { title: 'Подарочные сертификаты на любую услугу', description: 'Идеальный подарок', icon: null, sortOrder: 3 },
          { title: 'Оплата картой или наличными', description: 'Удобный способ расчета', icon: null, sortOrder: 4 },
          { title: 'Парковка рядом, Wi-Fi в студии', description: 'Комфорт для клиентов', icon: null, sortOrder: 5 }
        ],
        sectionTitles: {
          servicesTitle: 'Зоны и цены',
          portfolioTitle: 'Было / стало',
          galleryTitle: 'Галерея работ',
          reviewsTitle: 'Отзывы',
          trainingTitle: 'Обучение',
          faqTitle: 'Вопросы'
        },
        seo: {
          metaTitle: 'Перманентный макияж в Лиде: студия Екатерины Богатко',
          metaDescription: 'Перманент бровей, губ и век в Лиде, исправление старого татуажа, бесплатная консультация и эскиз. Мастер-инструктор Екатерина, ул. 7 Ноября, 8к1, Вт–Сб 11:00–20:00.',
          noIndex: false
        },
        publishedAt: new Date().toISOString()
      }
    });
    console.log('✅ Homepage created');
  }

  // ============================================================
  // SERVICES
  // ============================================================
  const services = [
    { name: 'Брови', price: 290, priceLabel: '290 Br', description: '<p>Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.</p>', sortOrder: 0 },
    { name: 'Губы', price: 290, priceLabel: '290 Br', description: '<p>Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.</p>', sortOrder: 1 },
    { name: 'Веки', price: 190, priceLabel: 'от 190 Br', description: '<p>Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.</p>', sortOrder: 2 },
    { name: 'Исправить старый татуаж', price: 260, priceLabel: 'от 260 Br', description: '<p>Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.</p>', sortOrder: 3 },
    { name: 'Удаление татуажа', price: 80, priceLabel: '80 Br', description: '<p>Когда перекрыть нельзя: сначала выводим старый пигмент.</p>', sortOrder: 4 },
    { name: 'Ламинирование ресниц', price: 60, priceLabel: '60 Br', description: '<p>Изгиб и уход за ресницами без наращивания.</p>', sortOrder: 5 }
  ];

  for (const svc of services) {
    const exists = await strapi.db.query('api::service.service').findOne({ where: { name: svc.name } });
    if (!exists) {
      await strapi.db.query('api::service.service').create({
        data: { ...svc, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ Services created');

  // ============================================================
  // PORTFOLIO WORKS
  // ============================================================
  const portfolioWorks = [
    { title: 'Перманент губ', category: 'Губы', description: 'Бледный контур стал ровным и ярким.', sortOrder: 0 },
    { title: 'Межресничка и стрелка', category: 'Веки', description: 'Межресничка и стрелка с растушёвкой.', sortOrder: 1 },
    { title: 'Исправление старой стрелки', category: 'Веки', description: 'Синяя старая стрелка заменена на аккуратную новую.', sortOrder: 2 },
    { title: 'Перекрытие серых бровей', category: 'Брови', description: 'Серо-синие брови перекрыты тёплым оттенком.', sortOrder: 3 },
    { title: 'Коррекция контура бровей', category: 'Брови', description: 'Жёсткий контур бровей стал мягче и естественнее.', sortOrder: 4 }
  ];

  for (const work of portfolioWorks) {
    const exists = await strapi.db.query('api::portfolio-work.portfolio-work').findOne({ where: { title: work.title } });
    if (!exists) {
      await strapi.db.query('api::portfolio-work.portfolio-work').create({
        data: { ...work, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ Portfolio Works created');

  // ============================================================
  // GALLERY IMAGES
  // ============================================================
  const galleryImages = [
    { alt: 'Перманент губ, крупный план', caption: 'Перманент губ', sortOrder: 0 },
    { alt: 'Межресничка, крупный план', caption: 'Межресничка', sortOrder: 1 },
    { alt: 'Межресничка и ресницы, крупный план', caption: 'Межресничка и ресницы', sortOrder: 2 },
    { alt: 'Стрелки и межресничка: три работы', caption: 'Стрелки и межресничка', sortOrder: 3 },
    { alt: 'Ламинирование ресниц', caption: 'Ламинирование ресниц', sortOrder: 4 }
  ];

  for (const img of galleryImages) {
    const exists = await strapi.db.query('api::gallery-image.gallery-image').findOne({ where: { alt: img.alt } });
    if (!exists) {
      await strapi.db.query('api::gallery-image.gallery-image').create({
        data: { ...img, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ Gallery Images created');

  // ============================================================
  // REVIEWS
  // ============================================================
  const reviews = [
    { author: 'Анна', reviewText: 'Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!', rating: 5, reviewDate: '2024-01-15', source: 'yandex', sortOrder: 0 },
    { author: 'Мария', reviewText: 'Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!', rating: 5, reviewDate: '2024-03-20', source: 'yandex', sortOrder: 1 },
    { author: 'Елена', reviewText: 'Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.', rating: 5, reviewDate: '2024-05-10', source: 'instagram', sortOrder: 2 },
    { author: 'Ольга', reviewText: 'Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!', rating: 5, reviewDate: '2023-11-05', source: 'yandex', sortOrder: 3 }
  ];

  for (const rev of reviews) {
    const exists = await strapi.db.query('api::review.review').findOne({ where: { author: rev.author, reviewDate: rev.reviewDate } });
    if (!exists) {
      await strapi.db.query('api::review.review').create({
        data: { ...rev, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ Reviews created');

  // ============================================================
  // TRAINING COURSES
  // ============================================================
  const courses = [
    {
      title: 'Перманент с нуля',
      subtitle: 'Индивидуально, около месяца',
      description: '<p>Полный курс обучения перманентному макияжу с нуля.</p>',
      program: [
        { text: 'Брови база: 4 дня погружения и неделя онлайн, 5 моделей' },
        { text: 'Губы база: 2 дня, 3 модели' },
        { text: 'Межресничка: 1 день интенсивной отработки' },
        { text: 'Тест-драйв профессии: 5 часов, чтобы примерить её на себя' }
      ],
      duration: 'около месяца',
      price: 450,
      sortOrder: 0
    },
    {
      title: 'Повышение по перманенту',
      subtitle: 'Для действующих мастеров',
      description: '<p>Мастер-классы для повышения квалификации.</p>',
      program: [
        { text: 'МК «Штрих, схема, контур»: работа над ошибками на латексе' },
        { text: 'МК брови, губы или глаза: 1 день, 1 модель' },
        { text: 'МК «Возрастная кожа»' },
        { text: 'МК «Перекрытие бровей»: работа с цветом' }
      ],
      duration: '1 день',
      price: 600,
      sortOrder: 1
    },
    {
      title: 'Ламинирование и брови',
      subtitle: 'Дополнительный доход в прайс',
      description: '<p>Курсы по ламинированию ресниц и бровисту.</p>',
      program: [
        { text: 'Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня' },
        { text: 'Бровист: экспресс за 1 день, 3 отработки' },
        { text: 'МК по скорости и валикам' }
      ],
      duration: '1–3 дня',
      price: 500,
      sortOrder: 2
    }
  ];

  for (const course of courses) {
    const exists = await strapi.db.query('api::training-course.training-course').findOne({ where: { title: course.title } });
    if (!exists) {
      await strapi.db.query('api::training-course.training-course').create({
        data: { ...course, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ Training Courses created');

  // ============================================================
  // FAQS
  // ============================================================
  const faqs = [
    { question: 'Сколько стоит перманент бровей в Лиде?', answer: '<p>В студии Екатерины Богатко перманент бровей стоит 290 Br, губ 290 Br, век от 190 Br. Цены из карточки студии на Яндекс Картах, точную стоимость Екатерина назовёт на бесплатной консультации.</p>', sortOrder: 0 },
    { question: 'Можно ли исправить старый или неудачный татуаж?', answer: '<p>Да, это одна из главных специализаций студии: перекрытие синих, серых, зелёных и красных бровей и старых стрелок от 260 Br. Если перекрыть нельзя, сначала делают удаление (80 Br).</p>', sortOrder: 1 },
    { question: 'Консультация платная?', answer: '<p>Нет. Консультация и отрисовка эскиза бесплатные: и перед первым перманентом, и по исправлению старого.</p>', sortOrder: 2 },
    { question: 'Где находится студия и когда работает?', answer: '<p>Лида, улица 7 Ноября, 8к1, рядом остановка «Районная поликлиника». Работает со вторника по субботу с 11:00 до 20:00, по предварительной записи. Рядом есть парковка.</p>', sortOrder: 3 },
    { question: 'Как записаться?', answer: '<p>Напишите Екатерине в Telegram @katja_lami, в WhatsApp или Viber, или позвоните: +375 29 851-67-56.</p>', sortOrder: 4 },
    { question: 'Есть ли обучение перманенту?', answer: '<p>Да. Екатерина мастер-инструктор: курсы с нуля (брови, губы, межресничка), повышение квалификации, ламинирование ресниц и бровист. Курсы от 450 Br.</p>', sortOrder: 5 }
  ];

  for (const faq of faqs) {
    const exists = await strapi.db.query('api::faq.faq').findOne({ where: { question: faq.question } });
    if (!exists) {
      await strapi.db.query('api::faq.faq').create({
        data: { ...faq, isActive: true, publishedAt: new Date().toISOString() }
      });
    }
  }
  console.log('✅ FAQs created');

  console.log('🎉 Seed data completed!');
};