import { createRequire } from 'node:module';
const require = createRequire('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/package.json');
(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const uid = 'api::homepage.homepage';
  try {
    const pub = await strapi.documents(uid).findMany({ status: 'published', populate: true });
    const p = Array.isArray(pub) ? pub[0] : pub;
    console.log('published sectionTitles:', JSON.stringify(p?.sectionTitles));
    // strip meta
    const data = { ...p };
    ['id','documentId','createdAt','updatedAt','publishedAt','createdBy','updatedBy','localizations'].forEach(k => delete data[k]);
    await strapi.documents(uid).update({ documentId: p.documentId, data });
    console.log('update with full data OK');
    // verify draft now has sectionTitles
    const draft = await strapi.documents(uid).findMany({ status: 'draft', populate: true });
    const d = Array.isArray(draft) ? draft[0] : draft;
    console.log('draft sectionTitles after:', JSON.stringify(d?.sectionTitles));
    console.log('draft benefits count:', d?.benefits?.length);
  } catch (e) {
    console.log('ERROR:', e.name, e.message.slice(0,300));
    if (e.details) console.log(JSON.stringify(e.details).slice(0,500));
  }
  await strapi.destroy();
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });