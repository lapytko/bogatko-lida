import { createRequire } from 'node:module';
const require = createRequire('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/package.json');
const path = require('node:path');
(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  try {
    const rows = await strapi.documents('api::site-setting.site-setting').findMany({ populate: ['contact', 'socialLinks', 'logo', 'seo'] });
    const site = Array.isArray(rows) ? rows[0] : rows;
    console.log('site contact:', JSON.stringify(site?.contact, null, 2));
    const contact = site.contact || {};
    const newContact = {
      phone: contact.phone,
      address: contact.address,
      openingHours: contact.openingHours,
      yandexMapsUrl: contact.yandexMapsUrl,
      email: contact.email,
      coordinates: { lat: 53.892285, lng: 25.294299 },
    };
    await strapi.documents('api::site-setting.site-setting').update({ documentId: site.documentId, data: { contact: newContact } });
    await strapi.documents('api::site-setting.site-setting').publish({ documentId: site.documentId });
    console.log('update+publish OK');
  } catch (e) {
    console.log('ERROR name:', e.name);
    console.log('ERROR message:', e.message);
    if (e.details) console.log('details:', JSON.stringify(e.details, null, 2));
    if (e.errors) console.log('errors:', JSON.stringify(e.errors, null, 2));
  }
  await strapi.destroy();
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });