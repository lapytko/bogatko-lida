// LEGACY DB SCRIPT — writes to the DB bypassing Strapi Document Service and may delete content.
// Guard: refuse to run unless ALLOW_LEGACY_DB_SCRIPTS=1. See backend/scripts/LEGACY_README.md.
if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
  console.error('Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md');
  process.exit(1);
}
const { createStrapi } = require('@strapi/strapi');

async function seed() {
  const strapi = await createStrapi({
    appDir: process.cwd(),
  }).load();

  strapi.log.level = 'info';

  try {
    // Create coordinate component first (nested in contact)
    const coordinates = await strapi.db.query('shared.coordinates').create({
      data: {
        lat: 53.892285,
        lng: 25.294299,
        locale: 'ru'
      }
    });

    // Create components first
    const contact = await strapi.db.query('shared.contact').create({
      data: {
        phone: '+375 29 851-67-56',
        address: 'г. Лида, ул. 7 Ноября, 8к1',
        openingHours: 'Вт–Сб 11:00–20:00',
        coordinates: coordinates.id,
        yandexMapsUrl: 'https://yandex.ru/maps/org/56931972974/',
        email: 'ekaterina.bogatko@example.com',
        locale: 'ru'
      }
    });

    const socialLinks = await strapi.db.query('shared.social-links').create({
      data: {
        telegramUrl: 'https://t.me/katja_lami',
        instagramUrl: 'https://www.instagram.com/ekarerina_bogatko_pm',
        whatsappUrl: 'https://wa.me/375298516756',
        viberUrl: 'viber://chat?number=%2B375298516756',
        locale: 'ru'
      }
    });

    const siteSettingSeo = await strapi.db.query('shared.seo').create({
      data: {
        metaTitle: 'Студия перманентного макияжа Екатерины Богатко, Лида',
        metaDescription: 'Брови, губы, веки и исправление старого татуажа. Мастер-инструктор Екатерина. Бесплатная консультация и эскиз.',
        noIndex: false,
        locale: 'ru'
      }
    });

    // Site Setting
    const siteSetting = await strapi.db.query('api::site-setting.site-setting').create({
      data: {
        studioName: 'Студия Екатерины Богатко',
        contact: contact.id,
        socialLinks: socialLinks.id,
        copyrightText: '© 2026 Студия Екатерины Богатко. Все права защищены.',
        seo: siteSettingSeo.id,
        publishedAt: new Date().toISOString(),
        locale: 'ru'
      }
    });
    console.log('✅ Site Setting created:', siteSetting.id);

    // Homepage components
    const sectionTitles = await strapi.db.query('shared.section-titles').create({
      data: {
        servicesTitle: 'Зоны и цены',
        portfolioTitle: 'Было / стало',
        galleryTitle: 'Галерея работ',
        reviewsTitle: 'Отзывы',
        trainingTitle: 'Обучение',
        faqTitle: 'Вопросы',
        locale: 'ru'
      }
    });

    const homepageSeo = await strapi.db.query('shared.seo').create({
      data: {
        metaTitle: 'Студия перманентного макияжа Екатерины Богатко, Лида',
        metaDescription: 'Брови, губы, веки и исправление старого татуажа. Мастер-инструктор Екатерина. Бесплатная консультация и эскиз.',
        noIndex: false,
        locale: 'ru'
      }
    });

    // Homepage
    const homepage = await strapi.db.query('api::homepage.homepage').create({
      data: {
        heroTitle: 'Брови, губы и стрелки, которые не нужно рисовать по утрам',
        heroDescription: 'Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно.',
        rating: 4.7,
        masterName: 'Екатерина',
        masterDescription: 'Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.',
        masterQuote: '«Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»',
        sectionTitles: sectionTitles.id,
        seo: homepageSeo.id,
        publishedAt: new Date().toISOString(),
        locale: 'ru'
      }
    });
    console.log('✅ Homepage created:', homepage.id);

    // Services
    const services = [
      { name: 'Брови', price: 290, priceLabel: '290 Br', description: '<p>Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.</p>', sortOrder: 0 },
      { name: 'Губы', price: 290, priceLabel: '290 Br', description: '<p>Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.</p>', sortOrder: 1 },
      { name: 'Веки', price: 190, priceLabel: 'от 190 Br', description: '<p>Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.</p>', sortOrder: 2 },
      { name: 'Исправить старый татуаж', price: 260, priceLabel: 'от 260 Br', description: '<p>Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.</p>', sortOrder: 3 },
      { name: 'Удаление татуажа', price: 80, priceLabel: '80 Br', description: '<p>Когда перекрыть нельзя: сначала выводим старый пигмент.</p>', sortOrder: 4 },
      { name: 'Ламинирование ресниц', price: 60, priceLabel: '60 Br', description: '<p>Изгиб и уход за ресницами без наращивания.</p>', sortOrder: 5 }
    ];
    for (const svc of services) {
      await strapi.db.query('api::service.service').create({
        data: { ...svc, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ Services created');

    // Portfolio Works
    const portfolioWorks = [
      { title: 'Перманент губ', category: 'Губы', description: 'Бледный контур стал ровным и ярким.', sortOrder: 0 },
      { title: 'Межресничка и стрелка', category: 'Веки', description: 'Межресничка и стрелка с растушёвкой.', sortOrder: 1 },
      { title: 'Исправление старой стрелки', category: 'Веки', description: 'Синяя старая стрелка заменена на аккуратную новую.', sortOrder: 2 },
      { title: 'Перекрытие серых бровей', category: 'Брови', description: 'Серо-синие брови перекрыты тёплым оттенком.', sortOrder: 3 },
      { title: 'Коррекция контура бровей', category: 'Брови', description: 'Жёсткий контур бровей стал мягче и естественнее.', sortOrder: 4 }
    ];
    for (const work of portfolioWorks) {
      await strapi.db.query('api::portfolio-work.portfolio-work').create({
        data: { ...work, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ Portfolio Works created');

    // Gallery Images
    const galleryImages = [
      { alt: 'Перманент губ, крупный план', caption: 'Перманент губ', sortOrder: 0 },
      { alt: 'Межресничка, крупный план', caption: 'Межресничка', sortOrder: 1 },
      { alt: 'Межресничка и ресницы, крупный план', caption: 'Межресничка и ресницы', sortOrder: 2 },
      { alt: 'Стрелки и межресничка: три работы', caption: 'Стрелки и межресничка', sortOrder: 3 },
      { alt: 'Ламинирование ресниц', caption: 'Ламинирование ресниц', sortOrder: 4 }
    ];
    for (const img of galleryImages) {
      await strapi.db.query('api::gallery-image.gallery-image').create({
        data: { ...img, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ Gallery Images created');

    // Reviews
    const reviews = [
      { author: 'Анна', reviewText: 'Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!', rating: 5, reviewDate: '2024-01-15', source: 'yandex', sortOrder: 0 },
      { author: 'Мария', reviewText: 'Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!', rating: 5, reviewDate: '2024-03-20', source: 'yandex', sortOrder: 1 },
      { author: 'Елена', reviewText: 'Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.', rating: 5, reviewDate: '2024-05-10', source: 'instagram', sortOrder: 2 },
      { author: 'Ольга', reviewText: 'Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!', rating: 5, reviewDate: '2023-11-05', source: 'yandex', sortOrder: 3 }
    ];
    for (const rev of reviews) {
      await strapi.db.query('api::review.review').create({
        data: { ...rev, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ Reviews created');

    // Training Courses
    const courses = [
      {
        title: 'Перманент с нуля',
        subtitle: 'Индивидуально, около месяца',
        description: '<p>Полный курс обучения перманентному макияжу с нуля.</p>',
        duration: 'около месяца',
        price: 450,
        sortOrder: 0
      },
      {
        title: 'Повышение по перманенту',
        subtitle: 'Для действующих мастеров',
        description: '<p>Мастер-классы для повышения квалификации.</p>',
        duration: '1 день',
        price: 600,
        sortOrder: 1
      },
      {
        title: 'Ламинирование и брови',
        subtitle: 'Дополнительный доход в прайс',
        description: '<p>Курсы по ламинированию ресниц и бровисту.</p>',
        duration: '1–3 дня',
        price: 500,
        sortOrder: 2
      }
    ];
    for (const course of courses) {
      await strapi.db.query('api::training-course.training-course').create({
        data: { ...course, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ Training Courses created');

    // FAQs
    const faqs = [
      { question: 'Сколько стоит перманент бровей в Лиде?', answer: '<p>В студии Екатерины Богатко перманент бровей стоит 290 Br, губ 290 Br, век от 190 Br. Цены из карточки студии на Яндекс Картах, точную стоимость Екатерина назовёт на бесплатной консультации.</p>', sortOrder: 0 },
      { question: 'Можно ли исправить старый или неудачный татуаж?', answer: '<p>Да, это одна из главных специализаций студии: перекрытие синих, серых, зелёных и красных бровей и старых стрелок от 260 Br. Если перекрыть нельзя, сначала делают удаление (80 Br).</p>', sortOrder: 1 },
      { question: 'Консультация платная?', answer: '<p>Нет. Консультация и отрисовка эскиза бесплатные: и перед первым перманентом, и по исправлению старого.</p>', sortOrder: 2 },
      { question: 'Где находится студия и когда работает?', answer: '<p>Лида, улица 7 Ноября, 8к1, рядом остановка «Районная поликлиника». Работает со вторника по субботу с 11:00 до 20:00, по предварительной записи. Рядом есть парковка.</p>', sortOrder: 3 },
      { question: 'Как записаться?', answer: '<p>Напишите Екатерине в Telegram @katja_lami, в WhatsApp или Viber, или позвоните: +375 29 851-67-56.</p>', sortOrder: 4 },
      { question: 'Есть ли обучение перманенту?', answer: '<p>Да. Екатерина мастер-инструктор: курсы с нуля (брови, губы, межресничка), повышение квалификации, ламинирование ресниц и бровист. Курсы от 450 Br.</p>', sortOrder: 5 }
    ];
    for (const faq of faqs) {
      await strapi.db.query('api::faq.faq').create({
        data: { ...faq, isActive: true, publishedAt: new Date().toISOString(), locale: 'ru' }
      });
    }
    console.log('✅ FAQs created');

    console.log('\n🎉 All seed data created successfully!');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await strapi.destroy();
    process.exit(0);
  }
}

seed();