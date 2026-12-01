// LEGACY DB SCRIPT — writes to the DB bypassing Strapi Document Service and may delete content.
// Guard: refuse to run unless ALLOW_LEGACY_DB_SCRIPTS=1. See backend/scripts/LEGACY_README.md.
if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
  console.error('Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md');
  process.exit(1);
}
const { createStrapi } = require('@strapi/strapi');

async function fixAllData() {
  const strapi = await createStrapi({ appDir: process.cwd() }).load();
  strapi.log.level = 'info';

  try {
    console.log('🔧 Starting comprehensive data fix...\n');

    // ============================================================
    // 1. FIX: Homepage - clean up and create proper data
    // ============================================================
    console.log('1. Fixing Homepage...');
    
    // Delete existing homepage entries (both draft and published)
    await strapi.db.connection.raw('DELETE FROM homepage_cmps WHERE entity_id IN (SELECT id FROM homepage)');
    await strapi.db.connection.raw('DELETE FROM homepage');
    
    // Create components first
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
    
    // Create 6 benefits (features)
    const benefitsData = [
      { title: 'Бесплатная консультация и эскиз', description: 'Перед любой процедуре', icon: null, sortOrder: 0 },
      { title: 'Перекрытие синих, серых и цветных бровей', description: 'Сложные случаи — наша специализация', icon: null, sortOrder: 1 },
      { title: 'Трихопигментация', description: 'Имитация волосков при выпадении', icon: null, sortOrder: 2 },
      { title: 'Подарочные сертификаты на любую услугу', description: 'Идеальный подарок', icon: null, sortOrder: 3 },
      { title: 'Оплата картой или наличными', description: 'Удобный способ расчета', icon: null, sortOrder: 4 },
      { title: 'Парковка рядом, Wi-Fi в студии', description: 'Комфорт для клиентов', icon: null, sortOrder: 5 }
    ];
    
    const benefitIds = [];
    for (const b of benefitsData) {
      const benefit = await strapi.db.query('shared.feature').create({
        data: { ...b, locale: 'ru' }
      });
      benefitIds.push(benefit.id);
    }
    
    // Create Homepage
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
    console.log(`   ✅ Homepage created (id: ${homepage.id})`);
    
    // Link components to homepage
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (?, ?, 'shared.section-titles', 'sectionTitles', 0)
    `, [homepage.id, sectionTitles.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (?, ?, 'shared.seo', 'seo', 0)
    `, [homepage.id, homepageSeo.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (?, ?, 'shared.hero-button', 'heroButtons', 0)
    `, [homepage.id, heroBtn1.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (?, ?, 'shared.hero-button', 'heroButtons', 1)
    `, [homepage.id, heroBtn2.id]);
    
    for (let i = 0; i < benefitIds.length; i++) {
      await strapi.db.connection.raw(`
        INSERT INTO homepage_cmps (entity_id, cmp_id, component_type, field, "order")
        VALUES (?, ?, 'shared.feature', 'benefits', ?)
      `, [homepage.id, benefitIds[i], i]);
    }
    
    console.log('   ✅ Homepage components linked');

    // ============================================================
    // 2. FIX: Site Settings - clean up duplicates
    // ============================================================
    console.log('\n2. Fixing Site Settings (cleaning duplicates)...');
    
    // Delete old site_settings_cmps
    await strapi.db.connection.raw('DELETE FROM site_settings_cmps');
    
    // Keep only the latest of each component type
    await strapi.db.connection.raw('DELETE FROM components_shared_contacts WHERE id NOT IN (SELECT MAX(id) FROM components_shared_contacts)');
    await strapi.db.connection.raw('DELETE FROM components_shared_social_links WHERE id NOT IN (SELECT MAX(id) FROM components_shared_social_links)');
    await strapi.db.connection.raw('DELETE FROM components_shared_seos WHERE id NOT IN (SELECT MAX(id) FROM components_shared_seos)');
    await strapi.db.connection.raw('DELETE FROM components_shared_section_titles WHERE id NOT IN (SELECT MAX(id) FROM components_shared_section_titles)');
    
    // Get the remaining component IDs
    const contact = await strapi.db.query('shared.contact').findOne({ orderBy: { id: 'desc' } });
    const socialLinks = await strapi.db.query('shared.social-links').findOne({ orderBy: { id: 'desc' } });
    const siteSeo = await strapi.db.query('shared.seo').findOne({ orderBy: { id: 'desc' } });
    
    // Update site_settings_cmps with correct component IDs
    await strapi.db.connection.raw(`
      INSERT INTO site_settings_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (1, ?, 'shared.contact', 'contact', 0)
    `, [contact.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO site_settings_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (1, ?, 'shared.social-links', 'socialLinks', 0)
    `, [socialLinks.id]);
    
    await strapi.db.connection.raw(`
      INSERT INTO site_settings_cmps (entity_id, cmp_id, component_type, field, "order")
      VALUES (1, ?, 'shared.seo', 'seo', 0)
    `, [siteSeo.id]);
    
    console.log('   ✅ Site Settings duplicates cleaned and linked');

    // ============================================================
    // 3. FIX: Homepage media - link hero and master images
    // ============================================================
    console.log('\n3. Linking Homepage images...');
    
    // Get file IDs for hero and master images
    const heroFile = await strapi.db.query('plugin::upload.file').findOne({ where: { name: 'geroj.webp' }, orderBy: { createdAt: 'desc' } });
    const masterFile = await strapi.db.query('plugin::upload.file').findOne({ where: { name: 'master.webp' }, orderBy: { createdAt: 'desc' } });
    
    if (heroFile) {
      await strapi.db.connection.raw(`
        INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
        VALUES (?, ?, 'api::homepage.homepage', 'heroImage', 0)
      `, [heroFile.id, homepage.id]);
      console.log(`   ✅ Hero image linked (file_id: ${heroFile.id})`);
    }
    
    if (masterFile) {
      await strapi.db.connection.raw(`
        INSERT INTO files_related_mph (file_id, related_id, related_type, field, "order")
        VALUES (?, ?, 'api::homepage.homepage', 'masterImage', 0)
      `, [masterFile.id, homepage.id]);
      console.log(`   ✅ Master image linked (file_id: ${masterFile.id})`);
    }

    // ============================================================
    // 4. FIX: Services - ensure slug is populated
    // ============================================================
    console.log('\n4. Fixing Services slugs...');
    
    const services = await strapi.db.query('api::service.service').findMany({});
    
    function slugify(text) {
      return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    for (const svc of services) {
      if (!svc.slug) {
        const slug = slugify(svc.name);
        await strapi.db.query('api::service.service').update({
          where: { id: svc.id },
          data: { slug }
        });
        console.log(`   ✅ Service "${svc.name}" -> slug: "${slug}"`);
      }
    }

    // ============================================================
    // 5. FIX: Training Courses - link program items
    // ============================================================
    console.log('\n5. Linking Training Course programs...');
    
    // Clear existing training_courses_cmps
    await strapi.db.connection.raw('DELETE FROM training_courses_cmps');
    
    const courses = await strapi.db.query('api::training-course.training-course').findMany({ orderBy: { sortOrder: 'asc' } });
    const programItems = await strapi.db.query('shared.program-item').findMany({ orderBy: { id: 'asc' } });
    
    // Group program items by course (4 items per course)
    const itemsPerCourse = 4;
    for (let i = 0; i < courses.length; i++) {
      const course = courses[i];
      const startIdx = i * itemsPerCourse;
      const endIdx = startIdx + itemsPerCourse;
      const courseItems = programItems.slice(startIdx, endIdx);
      
      for (let j = 0; j < courseItems.length; j++) {
        await strapi.db.connection.raw(`
          INSERT INTO training_courses_cmps (entity_id, cmp_id, component_type, field, "order")
          VALUES (?, ?, 'shared.program-item', 'program', ?)
        `, [course.id, courseItems[j].id, j]);
      }
    }
    console.log('   ✅ Training Course programs linked');

    // ============================================================
    // 6. FIX: Clean up duplicate FAQs
    // ============================================================
    console.log('\n6. Cleaning duplicate/test FAQs...');
    
    // Delete test FAQs (those with "ннннннннннннннннн" or similar)
    await strapi.db.connection.raw(`DELETE FROM faqs WHERE question LIKE '%нннннн%' OR question LIKE '%test%' OR question LIKE '%test%'`);
    console.log('   ✅ Test FAQs removed');

    // ============================================================
    // 7. FIX: Ensure all collection types have proper data
    // ============================================================
    console.log('\n7. Verifying all collection types...');
    
    // Check each collection type
    const checks = [
      { name: 'Services', query: 'api::service.service' },
      { name: 'Portfolio Works', query: 'api::portfolio-work.portfolio-work' },
      { name: 'Gallery Images', query: 'api::gallery-image.gallery-image' },
      { name: 'Reviews', query: 'api::review.review' },
      { name: 'Training Courses', query: 'api::training-course.training-course' },
      { name: 'FAQs', query: 'api::faq.faq' }
    ];
    
    for (const check of checks) {
      const count = await strapi.db.query(check.query).count({ where: { isActive: true, publishedAt: { $notNull: true } } });
      console.log(`   ${check.name}: ${count} published active records`);
    }

    // ============================================================
    // 8. VERIFY: Check all fixes
    // ============================================================
    console.log('\n🔍 Verifying fixes...');
    
    // Check homepage
    const homepageCheck = await strapi.db.query('api::homepage.homepage').findOne({ 
      where: { documentId: 'hpwynaao4v9beiwrp7ytayak' },
      populate: '*'
    });
    console.log('   Homepage:', homepageCheck ? '✅' : '❌');
    if (homepageCheck) {
      console.log(`     heroTitle: ${homepageCheck.heroTitle?.substring(0, 50)}...`);
      console.log(`     heroButtons: ${homepageCheck.heroButtons?.length || 0}`);
      console.log(`     benefits: ${homepageCheck.benefits?.length || 0}`);
      console.log(`     heroImage: ${homepageCheck.heroImage ? '✅' : '❌'}`);
      console.log(`     masterImage: ${homepageCheck.masterImage ? '✅' : '❌'}`);
    }
    
    // Check site settings
    const siteSettings = await strapi.db.query('api::site-setting.site-setting').findOne({ populate: '*' });
    console.log('   Site Settings:', siteSettings ? '✅' : '❌');
    
    // Check services
    const servicesCheck = await strapi.db.query('api::service.service').findMany({ populate: 'image', where: { isActive: true } });
    console.log(`   Services: ${servicesCheck.length} (with images: ${servicesCheck.filter(s => s.image).length})`);
    
    // Check portfolio
    const portfolioCheck = await strapi.db.query('api::portfolio-work.portfolio-work').findMany({ populate: ['beforeImage', 'afterImage'], where: { isActive: true } });
    console.log(`   Portfolio: ${portfolioCheck.length} (with images: ${portfolioCheck.filter(p => p.beforeImage && p.afterImage).length})`);
    
    // Check gallery
    const galleryCheck = await strapi.db.query('api::gallery-image.gallery-image').findMany({ populate: 'image', where: { isActive: true } });
    console.log(`   Gallery: ${galleryCheck.length} (with images: ${galleryCheck.filter(g => g.image).length})`);
    
    // Check training courses
    const trainingCheck = await strapi.db.query('api::training-course.training-course').findMany({ populate: ['image', 'program'], where: { isActive: true } });
    console.log(`   Training Courses: ${trainingCheck.length} (with programs: ${trainingCheck.filter(t => t.program && t.program.length > 0).length})`);
    
    // Check reviews
    const reviewsCheck = await strapi.db.query('api::review.review').findMany({ where: { isActive: true } });
    console.log(`   Reviews: ${reviewsCheck.length}`);
    
    // Check FAQs
    const faqsCheck = await strapi.db.query('api::faq.faq').findMany({ where: { isActive: true } });
    console.log(`   FAQs: ${faqsCheck.length}`);
    
    console.log('\n🎉 All fixes applied successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  } finally {
    await strapi.destroy();
    process.exit(0);
  }
}

fixAllData();