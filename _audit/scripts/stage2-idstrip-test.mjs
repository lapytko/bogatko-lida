import { createRequire } from 'node:module';
const require = createRequire('G:/chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab/bogatko-lida/backend/package.json');
const META = ['id','documentId','createdAt','updatedAt','publishedAt','createdBy','updatedBy','localizations'];
function stripMeta(o){ const d={...o}; META.forEach(k=>delete d[k]); return d; }
function stripCompIds(data){
  const d = {...data};
  for (const [k,v] of Object.entries(d)) {
    if (Array.isArray(v)) d[k] = v.map(x => (x && typeof x==='object') ? stripMeta(x) : x);
    else if (v && typeof v==='object' && !Array.isArray(v)) d[k] = stripMeta(v);
  }
  return d;
}
(async () => {
  const { createStrapi } = require('@strapi/strapi');
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  const uid = 'api::homepage.homepage';
  try {
    const pub = await strapi.documents(uid).findMany({ status:'published', populate:['heroImage','masterImage','heroButtons','benefits','sectionTitles','seo'] });
    const p = Array.isArray(pub)?pub[0]:pub;
    const data = stripCompIds(stripMeta(p));
    await strapi.documents(uid).update({ documentId: p.documentId, data });
    console.log('update OK (id-stripped)');
    const draft = await strapi.documents(uid).findMany({ status:'draft', populate:['heroButtons','benefits','sectionTitles','seo'] });
    const d = Array.isArray(draft)?draft[0]:draft;
    console.log('draft heroButtons:', d?.heroButtons?.length, 'benefits:', d?.benefits?.length, 'sectionTitles:', JSON.stringify(d?.sectionTitles));
  } catch(e){ console.log('ERROR:', e.name, e.message.slice(0,300)); }
  await strapi.destroy(); process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});