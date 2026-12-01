import { spawn } from 'child_process';

const API_URL = 'http://127.0.0.1:1337/api';
const ADMIN_TOKEN = '453712e07f45c54f6e333a825f1d029e8dae0a716dd674cc33cbdcece851b37ce5f7e4109eba8c14c00ccc06e28996396e0a516a650bb6021aa093f2db7be6faba00a90f9db1dbd70e20253af68bad7e1c91e0309a59e6d9e8d9ae5f90698514d6e42afe4dff5c5d08aa9b7349ba6873c0bef64bec88142c2bef4f360289aeeb';

function runCurl(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('curl.exe', args, { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    let stdout = '', stderr = '';
    proc.stdout.on('data', d => stdout += d.toString());
    proc.stderr.on('data', d => stderr += d.toString());
    proc.on('close', code => code === 0 ? resolve(stdout.trim()) : reject(new Error(stderr || `Exit ${code}`)));
  });
}

async function putContentManager(collectionType, documentId, data) {
  const json = JSON.stringify({ data });
  const args = [
    '-X', 'PUT',
    '-H', `Authorization: Bearer ${ADMIN_TOKEN}`,
    '-H', 'Content-Type: application/json',
    '-d', json,
    `${API_URL}/content-manager/collection-types/${collectionType}/${documentId}`
  ];
  return runCurl(args);
}

async function putSingleType(contentType, data) {
  const json = JSON.stringify({ data });
  const args = [
    '-X', 'PUT',
    '-H', `Authorization: Bearer ${ADMIN_TOKEN}`,
    '-H', 'Content-Type: application/json',
    '-d', json,
    `${API_URL}/content-manager/single-types/${contentType}`
  ];
  return runCurl(args);
}

async function main() {
  console.log('🚀 Populating site content from original layout...\n');

  // ============================================================
  // 1. UPDATE HOMEPAGE (Single Type)
  // ============================================================
  console.log('1. Updating Homepage...');
  await putSingleType('api::homepage.homepage', {
    heroTitle: 'Брови, губы и стрелки, которые не нужно рисовать по утрам',
    heroDescription: 'Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно.',
    rating: 4.7,
    masterName: 'Екатерина',
    masterDescription: 'Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.',
    masterQuote: '«Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»',
    sectionTitles: {
      servicesTitle: 'Зоны и цены',
      portfolioTitle: 'Было / стало',
      galleryTitle: 'Галерея работ',
      reviewsTitle: 'Отзывы',
      trainingTitle: 'Обучение',
      faqTitle: 'Вопросы'
    },
    seo: {
      metaTitle: 'Студия перманентного макияжа Екатерины Богатко, Лида',
      metaDescription: 'Брови, губы, веки и исправление старого татуажа. Мастер-инструктор Екатерина. Бесплатная консультация и эскиз.',
      noIndex: false
    }
  });
  console.log('   ✅ Homepage updated');

  // ============================================================
  // 2. UPDATE SITE SETTINGS (Single Type)
  // ============================================================
  console.log('2. Updating Site Settings...');
  await putSingleType('api::site-setting.site-setting', {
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
    }
  });
  console.log('   ✅ Site Settings updated');

  // ============================================================
  // 3. UPDATE SERVICES (6 items)
  // ============================================================
  console.log('3. Updating Services...');
  
  const services = [
    { docId: 'u227odxr8c5n2sq8lase0q24', name: 'Брови', price: 290, priceLabel: '290 Br', description: '<p>Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.</p>' },
    { docId: 'qmdeeqkj35231b58n98qlmyn', name: 'Губы', price: 290, priceLabel: '290 Br', description: '<p>Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.</p>' },
    { docId: 'etaq4qzix1630qpzwtvvhcwq', name: 'Веки', price: 190, priceLabel: 'от 190 Br', description: '<p>Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.</p>' },
    { docId: 'que1lf9zsrq1d57vjccdm0j5', name: 'Исправить старый татуаж', price: 260, priceLabel: 'от 260 Br', description: '<p>Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.</p>' },
    { docId: 'z06t78l1gmwrbv2kf4ifdefm', name: 'Удаление татуажа', price: 80, priceLabel: '80 Br', description: '<p>Когда перекрыть нельзя: сначала выводим старый пигмент.</p>' },
    { docId: 'km9kxqvoqskaqnbtpy1k9irn', name: 'Ламинирование ресниц', price: 60, priceLabel: '60 Br', description: '<p>Изгиб и уход за ресницами без наращивания.</p>' }
  ];

  for (const svc of services) {
    await putContentManager('api::service.service', svc.docId, {
      name: svc.name,
      price: svc.price,
      priceLabel: svc.priceLabel,
      description: svc.description,
      isActive: true,
      sortOrder: services.indexOf(svc)
    });
    console.log(`   ✅ ${svc.name}`);
  }

  // ============================================================
  // 4. UPDATE PORTFOLIO WORKS (5 items)
  // ============================================================
  console.log('\n4. Updating Portfolio Works...');
  
  const portfolio = [
    { docId: 'mbsejugpwr0vrip1b1ahiw70', title: 'Перманент губ', category: 'Губы', description: 'Бледный контур стал ровным и ярким.', sortOrder: 0 },
    { docId: 'e21yh3112qjkvvxhroreydvf', title: 'Межресничка и стрелка', category: 'Веки', description: 'Межресничка и стрелка с растушёвкой.', sortOrder: 1 },
    { docId: 'khjepn562vwk3gyj5njwev07', title: 'Исправление старой стрелки', category: 'Веки', description: 'Синяя старая стрелка заменена на аккуратную новую.', sortOrder: 2 },
    { docId: 'uf62hv6ag5cypka9z8pvx1vx', title: 'Перекрытие серых бровей', category: 'Брови', description: 'Серо-синие брови перекрыты тёплым оттенком.', sortOrder: 3 },
    { docId: 'tzl3jwfwv0sp23k6lirscvok', title: 'Коррекция контура бровей', category: 'Брови', description: 'Жёсткий контур бровей стал мягче и естественнее.', sortOrder: 4 }
  ];

  for (const work of portfolio) {
    await putContentManager('api::portfolio-work.portfolio-work', work.docId, {
      title: work.title,
      category: work.category,
      description: work.description,
      isActive: true,
      sortOrder: work.sortOrder
    });
    console.log(`   ✅ ${work.title}`);
  }

  // ============================================================
  // 5. UPDATE GALLERY IMAGES (5 items)
  // ============================================================
  console.log('\n5. Updating Gallery Images...');
  
  const gallery = [
    { docId: 'aez7l6wpns14z9iugprx6gog', alt: 'Перманент губ, крупный план', caption: 'Перманент губ', sortOrder: 0 },
    { docId: 'r4z9w76kpcmufe6tlkjmdk23', alt: 'Межресничка, крупный план', caption: 'Межресничка', sortOrder: 1 },
    { docId: 'rnnewkfnjgsdg3i8ri8qorzg', alt: 'Межресничка и ресницы, крупный план', caption: 'Межресничка и ресницы', sortOrder: 2 },
    { docId: 'cov4ls4nk70jfc31t2resdez', alt: 'Стрелки и межресничка: три работы', caption: 'Стрелки и межресничка', sortOrder: 3 },
    { docId: 'jd8tylku2l7ghj1mgltr9out', alt: 'Ламинирование ресниц', caption: 'Ламинирование ресниц', sortOrder: 4 }
  ];

  for (const img of gallery) {
    await putContentManager('api::gallery-image.gallery-image', img.docId, {
      alt: img.alt,
      caption: img.caption,
      isActive: true,
      sortOrder: img.sortOrder
    });
    console.log(`   ✅ ${img.alt}`);
  }

  // ============================================================
  // 6. UPDATE REVIEWS (4 items)
  // ============================================================
  console.log('\n6. Updating Reviews...');
  
  const reviews = [
    { docId: 'review-1', author: 'Ольга', reviewText: '«Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»', rating: 5, reviewDate: '2025-11-15', source: 'yandex', sortOrder: 0 },
    { docId: 'review-2', author: 'Мария', reviewText: 'Делала перманент бровей — результат превзошел ожидания! Форма идеальная, цвет естественный. Екатерина профессионал своего дела, всё объяснила, эскиз рисовала долго, пока не понравилось. Рекомендую!', rating: 5, reviewDate: '2025-10-22', source: 'yandex', sortOrder: 1 },
    { docId: 'review-3', author: 'Анастасия', reviewText: 'Исправила старый татуаж, который у другого мастера позеленел. Результат отличный, брови выглядят живыми. Спасибо огромное!', rating: 5, reviewDate: '2025-09-08', source: 'yandex', sortOrder: 2 },
    { docId: 'review-4', author: 'Елена', reviewText: 'Проходила обучение у Екатерины «Перманент с нуля». Очень подробно, много практики, атмосфера уютная. Теперь сама работаю и зарабатываю. Спасибо за знания!', rating: 5, reviewDate: '2025-08-30', source: 'yandex', sortOrder: 3 }
  ];

  // First, let's get existing reviews to find their documentIds
  const existingReviews = await runCurl([
    '-H', `Authorization: Bearer ${ADMIN_TOKEN}`,
    `${API_URL}/reviews?populate=*`
  ]);
  const reviewsData = JSON.parse(existingReviews);
  
  for (let i = 0; i < reviewsData.data.length && i < reviews.length; i++) {
    const existing = reviewsData.data[i];
    const review = reviews[i];
    await putContentManager('api::review.review', existing.documentId, {
      author: review.author,
      reviewText: review.reviewText,
      rating: review.rating,
      reviewDate: review.reviewDate,
      source: review.source,
      isActive: true,
      sortOrder: review.sortOrder
    });
    console.log(`   ✅ ${review.author}`);
  }

  // ============================================================
  // 7. UPDATE TRAINING COURSES (3 items)
  // ============================================================
  console.log('\n7. Updating Training Courses...');
  
  const courses = [
    { 
      docId: 'j9i7pswzpfaf7siyeuflfbyf', 
      title: 'Перманент с нуля', 
      subtitle: 'Индивидуально, около месяца', 
      description: '<p>Полный курс обучения перманентному макияжу с нуля.</p>',
      duration: 'около месяца',
      price: 450,
      sortOrder: 0
    },
    { 
      docId: 'bn7rk1ds09rmbceb88is54w1', 
      title: 'Повышение по перманенту', 
      subtitle: 'Для действующих мастеров', 
      description: '<p>Мастер-классы для повышения квалификации.</p>',
      duration: '1 день',
      price: 600,
      sortOrder: 1
    },
    { 
      docId: 'bobzojcj6vtedvrpsiz9imc5', 
      title: 'Ламинирование и брови', 
      subtitle: 'Дополнительный доход в прайс', 
      description: '<p>Курсы по ламинированию ресниц и бровисту.</p>',
      duration: '1–3 дня',
      price: 500,
      sortOrder: 2
    }
  ];

  for (const course of courses) {
    await putContentManager('api::training-course.training-course', course.docId, {
      title: course.title,
      subtitle: course.subtitle,
      description: course.description,
      duration: course.duration,
      price: course.price,
      isActive: true,
      sortOrder: course.sortOrder
    });
    console.log(`   ✅ ${course.title}`);
  }

  // ============================================================
  // 8. UPDATE FAQs (6 items)
  // ============================================================
  console.log('\n8. Updating FAQs...');
  
  const faqs = [
    { 
      question: 'Сколько стоит перманент бровей в Лиде?', 
      answer: '<p>В студии Екатерины Богатко перманент бровей стоит 290 Br, губ 290 Br, век от 190 Br. Цены из карточки студии на Яндекс Картах, точную стоимость Екатерина назовёт на бесплатной консультации.</p>',
      sortOrder: 0 
    },
    { 
      question: 'Можно ли исправить старый или неудачный татуаж?', 
      answer: '<p>Да, это одна из главных специализаций студии: перекрытие синих, серых, зелёных и красных бровей и старых стрелок от 260 Br. Если перекрыть нельзя, сначала делают удаление (80 Br).</p>',
      sortOrder: 1 
    },
    { 
      question: 'Консультация платная?', 
      answer: '<p>Нет. Консультация и отрисовка эскиза бесплатные: и перед первым перманентом, и по исправлению старого.</p>',
      sortOrder: 2 
    },
    { 
      question: 'Где находится студия и когда работает?', 
      answer: '<p>Лида, улица 7 Ноября, 8к1, рядом остановка «Районная поликлиника». Работает со вторника по субботу с 11:00 до 20:00, по предварительной записи. Рядом есть парковка.</p>',
      sortOrder: 3 
    },
    { 
      question: 'Как записаться?', 
      answer: '<p>Напишите Екатерине в Telegram @katja_lami, в WhatsApp или Viber, или позвоните: +375 29 851-67-56.</p>',
      sortOrder: 4 
    },
    { 
      question: 'Есть ли обучение перманенту?', 
      answer: '<p>Да. Екатерина мастер-инструктор: курсы с нуля (брови, губы, межресничка), повышение квалификации, ламинирование ресниц и бровист. Курсы от 450 Br.</p>',
      sortOrder: 5 
    }
  ];

  // Get existing FAQs
  const existingFaqs = await runCurl([
    '-H', `Authorization: Bearer ${ADMIN_TOKEN}`,
    `${API_URL}/faqs?populate=*`
  ]);
  const faqsData = JSON.parse(existingFaqs);
  
  for (let i = 0; i < faqsData.data.length && i < faqs.length; i++) {
    const existing = faqsData.data[i];
    const faq = faqs[i];
    await putContentManager('api::faq.faq', existing.documentId, {
      question: faq.question,
      answer: faq.answer,
      isActive: true,
      sortOrder: faq.sortOrder
    });
    console.log(`   ✅ ${faq.question.substring(0, 40)}...`);
  }

  console.log('\n🎉 All content populated successfully!');
}

main().catch(console.error);