// LEGACY DB SCRIPT — writes to the DB bypassing Strapi Document Service and may delete content.
// Guard: refuse to run unless ALLOW_LEGACY_DB_SCRIPTS=1. See backend/scripts/LEGACY_README.md.
if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
  console.error('Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md');
  process.exit(1);
}
const { createStrapi } = require('@strapi/strapi');

async function fixEditView() {
  const strapi = await createStrapi({ appDir: process.cwd() }).load();
  strapi.log.level = 'info';

  try {
    console.log('🔧 Starting Edit View fix...\n');

    // ============================================================
    // 1. FIX: component_type in homepage_cmps
    // ============================================================
    console.log('1. Fixing homepage_cmps component_type...');
    
    await strapi.db.connection.raw(`
      UPDATE homepage_cmps 
      SET component_type = 'shared.section-titles' 
      WHERE field = 'sectionTitles'
    `);
    
    await strapi.db.connection.raw(`
      UPDATE homepage_cmps 
      SET component_type = 'shared.seo' 
      WHERE field = 'seo'
    `);
    console.log('   ✅ homepage_cmps fixed');

    // ============================================================
    // 2. FIX: component_type in site_settings_cmps + duplicate cmp_id
    // ============================================================
    console.log('2. Fixing site_settings_cmps component_type and duplicates...');
    
    // First, create new component entries for contact, socialLinks, seo
    const contactComp = await strapi.db.query('shared.contact').create({
      data: {
        phone: '+375 29 851-67-56',
        address: 'г. Лида, ул. 7 Ноября, 8к1',
        openingHours: 'Вт–Сб 11:00–20:00',
        coordinates: { lat: 53.892285, lng: 25.294299 },
        yandexMapsUrl: 'https://yandex.ru/maps/org/56931972974/',
        email: 'ekaterina.bogatko@example.com',
        locale: 'ru'
      }
    });
    console.log(`   Created contact component: id=${contactComp.id}`);
    
    const socialLinksComp = await strapi.db.query('shared.social-links').create({
      data: {
        telegramUrl: 'https://t.me/katja_lami',
        instagramUrl: 'https://www.instagram.com/ekarerina_bogatko_pm',
        whatsappUrl: 'https://wa.me/375298516756',
        viberUrl: 'viber://chat?number=%2B375298516756',
        locale: 'ru'
      }
    });
    console.log(`   Created social-links component: id=${socialLinksComp.id}`);
    
    const siteSettingSeoComp = await strapi.db.query('shared.seo').create({
      data: {
        metaTitle: 'Студия перманентного макияжа Екатерины Богатко, Лида',
        metaDescription: 'Брови, губы, веки и исправление старого татуажа. Мастер-инструктор Екатерина. Бесплатная консультация и эскиз.',
        noIndex: false,
        locale: 'ru'
      }
    });
    console.log(`   Created seo component: id=${siteSettingSeoComp.id}`);

    // Update site_settings_cmps with correct component_type and new cmp_ids
    await strapi.db.connection.raw(`
      UPDATE site_settings_cmps 
      SET component_type = 'shared.contact', cmp_id = ?
      WHERE field = 'contact'
    `, [contactComp.id]);
    
    await strapi.db.connection.raw(`
      UPDATE site_settings_cmps 
      SET component_type = 'shared.social-links', cmp_id = ?
      WHERE field = 'socialLinks'
    `, [socialLinksComp.id]);
    
    await strapi.db.connection.raw(`
      UPDATE site_settings_cmps 
      SET component_type = 'shared.seo', cmp_id = ?
      WHERE field = 'seo'
    `, [siteSettingSeoComp.id]);
    
    console.log('   ✅ site_settings_cmps fixed with new component entries');

    // ============================================================
    // 3. CREATE: Hero Buttons (repeatable) - CLEAN UP DUPLICATES FIRST
    // ============================================================
    console.log('3. Creating Hero Buttons (cleaning duplicates first)...');
    
    // Delete existing heroButtons links
    await strapi.db.connection.raw(`
      DELETE FROM homepage_cmps WHERE field = 'heroButtons'
    `);
    
    // Delete existing hero-button components
    await strapi.db.connection.raw(`
      DELETE FROM components_shared_hero_buttons
    `);
    
    const heroBtn1 = await strapi.db.query('shared.hero-button').create({
      data: {
        label: 'Записаться на консультацию',
        url: 'https://t.me/katja_lami',
        variant: 'primary',
        openInNewTab: true,
        locale: 'ru'
      }
    });
    
    const heroBtn2 = await strapi.db.query('shared.hero-button').create({
      data: {
        label: 'Смотреть «было / стало»',
        url: '#raboty',
        variant: 'secondary',
        openInNewTab: false,
        locale: 'ru'
      }
    });

    // Link to homepage
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (1, ?, 'shared.hero-button', 'heroButtons', 0)
    `, [heroBtn1.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (1, ?, 'shared.hero-button', 'heroButtons', 1)
    `, [heroBtn2.id]);
    
    console.log('   ✅ Hero Buttons created and linked (2 items)');

    // ============================================================
    // 4. CREATE: Benefits/Features (repeatable) - 6 items
    // ============================================================
    console.log('4. Creating Benefits (Features)...');
    
    // Clean up existing
    await strapi.db.connection.raw(`
      DELETE FROM homepage_cmps WHERE field = 'benefits'
    `);
    await strapi.db.connection.raw(`
      DELETE FROM components_shared_features
    `);
    
    const benefitsData = [
      { title: 'Бесплатная консультация и эскиз', description: 'Перед любой процедуре', icon: null, sortOrder: 0 },
      { title: 'Перекрытие синих, серых и цветных бровей', description: 'Сложные случаи — наша специализация', icon: null, sortOrder: 1 },
      { title: 'Трихопигментация', description: 'Имитация волосков при выпадении', icon: null, sortOrder: 2 },
      { title: 'Подарочные сертификаты на любую услугу', description: 'Идеальный подарок', icon: null, sortOrder: 3 },
      { title: 'Оплата картой или наличными', description: 'Удобный способ расчета', icon: null, sortOrder: 4 },
      { title: 'Парковка рядом, Wi-Fi в студии', description: 'Комфорт для клиентов', icon: null, sortOrder: 5 }
    ];
    
    for (let i = 0; i < benefitsData.length; i++) {
      const benefit = await strapi.db.query('shared.feature').create({
        data: { ...benefitsData[i], locale: 'ru' }
      });
      
      await strapi.db.connection.raw(`
        INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
        VALUES (1, ?, 'shared.feature', 'benefits', ?)
      `, [benefit.id, i]);
    }
    console.log('   ✅ 6 Benefits created and linked');

    // ============================================================
    // 5. CREATE: Training Course Program Items (repeatable) - 11 items
    // ============================================================
    console.log('5. Creating Training Course Program Items...');
    
    // Clean up existing
    await strapi.db.connection.raw(`
      DELETE FROM training_courses_cmps
    `);
    await strapi.db.connection.raw(`
      DELETE FROM components_shared_program_items
    `);
    
    const courses = await strapi.db.query('api::training-course.training-course').findMany({});
    
    const programsData = [
      // Course 1: Перманент с нуля
      {
        courseIndex: 0,
        items: [
          'Брови база: 4 дня погружения и неделя онлайн, 5 моделей',
          'Губы база: 2 дня, 3 модели',
          'Межресничка: 1 день интенсивной отработки',
          'Тест-драйв профессии: 5 часов, чтобы примерить её на себя'
        ]
      },
      // Course 2: Повышение по перманенту
      {
        courseIndex: 1,
        items: [
          'МК «Штрих, схема, контур»: работа над ошибками на латексе',
          'МК брови, губы или глаза: 1 день, 1 модель',
          'МК «Возрастная кожа»',
          'МК «Перекрытие бровей»: работа с цветом'
        ]
      },
      // Course 3: Ламинирование и брови
      {
        courseIndex: 2,
        items: [
          'Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня',
          'Бровист: экспресс за 1 день, 3 отработки',
          'МК по скорости и валикам'
        ]
      }
    ];
    
    for (const courseData of programsData) {
      const course = courses[courseData.courseIndex];
      if (!course) continue;
      
      for (let i = 0; i < courseData.items.length; i++) {
        const programItem = await strapi.db.query('shared.program-item').create({
          data: { text: courseData.items[i], locale: 'ru' }
        });
        
        await strapi.db.connection.raw(`
          INSERT INTO training_courses_cmps (entity_id, cmp_id, component_type, field, "order")
          VALUES (?, ?, 'shared.program-item', 'program', ?)
        `, [course.id, programItem.id, i]);
      }
    }
    console.log('   ✅ 11 Program Items created and linked');

    // ============================================================
    // 6. FIX: Generate slugs for Services (with Cyrillic support)
    // ============================================================
    console.log('6. Generating slugs for Services...');
    
    const services = await strapi.db.query('api::service.service').findMany({});
    
    function slugify(text) {
      // Transliterate Cyrillic to Latin
      const cyrillicMap = {
        'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh',
        'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o',
        'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts',
        'ч': 'ch', 'ш': 'sh', 'щ': 'sch', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
      };
      
      return text
        .toLowerCase()
        .split('')
        .map(char => cyrillicMap[char] || char)
        .join('')
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    for (const service of services) {
      if (!service.slug) {
        const slug = slugify(service.name);
        await strapi.db.query('api::service.service').update({
          where: { id: service.id },
          data: { slug }
        });
        console.log(`   ✅ Service "${service.name}" -> slug: "${slug}"`);
      }
    }

    // ============================================================
    // 7. VERIFY: Check all fixes
    // ============================================================
    console.log('\n🔍 Verifying fixes...');
    
    // Check homepage_cmps
    const homepageCmps = await strapi.db.connection.raw('SELECT * FROM homepage_cmps');
    console.log('homepage_cmps:', JSON.stringify(homepageCmps, null, 2));
    
    // Check site_settings_cmps
    const siteSettingsCmps = await strapi.db.connection.raw('SELECT * FROM site_settings_cmps');
    console.log('site_settings_cmps:', JSON.stringify(siteSettingsCmps, null, 2));
    
    // Check training_courses_cmps
    const trainingCmps = await strapi.db.connection.raw('SELECT * FROM training_courses_cmps');
    console.log('training_courses_cmps:', JSON.stringify(trainingCmps, null, 2));
    
    // Check component tables
    const features = await strapi.db.query('shared.feature').findMany({});
    const heroButtons = await strapi.db.query('shared.hero-button').findMany({});
    const programItems = await strapi.db.query('shared.program-item').findMany({});
    
    console.log(`\n✅ Features: ${features.length}`);
    console.log(`✅ Hero Buttons: ${heroButtons.length}`);
    console.log(`✅ Program Items: ${programItems.length}`);
    
    // Check services slugs
    const updatedServices = await strapi.db.query('api::service.service').findMany({});
    updatedServices.forEach(s => console.log(`✅ Service "${s.name}" -> slug: "${s.slug}"`));

    console.log('\n🎉 All fixes applied successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  } finally {
    await strapi.destroy();
    process.exit(0);
  }
}

fixEditView();