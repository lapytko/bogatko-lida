const { createStrapi } = require('@strapi/strapi');

(async () => {
  const strapi = await createStrapi({ serveAdminPanel: false }).load();
  try {
    // Find and unpublish the test FAQ
    const faqs = await strapi.documents('api::faq.faq').findMany({
      filters: { documentId: 'phemzto3jy4kz0z9tp3181r1' },
      status: 'published'
    });
    if (faqs.length) {
      await strapi.documents('api::faq.faq').unpublish({ documentId: faqs[0].documentId });
      console.log('Test FAQ unpublished:', faqs[0].documentId);
    } else {
      console.log('Test FAQ not found or already unpublished');
    }
  } catch(e) { console.error(e); }
  await strapi.destroy();
})();