import { loadAllData } from './api.js';
import { config } from './config.js';
import { mediaUrl } from './strapi.js';

// ---- Flat Strapi 5 transforms (no attributes, no index fallback, server order) ----

function transformHomepage(homepage) {
  const d = homepage || {};
  return {
    title: d.heroTitle || '',
    description: d.heroDescription || '',
    image: mediaUrl(d.heroImage) || '',
    masterName: d.masterName || '',
    masterDesc: d.masterDescription || '',
    rating: d.rating ?? null,
    ratingCount: d.ratingCount ?? null,
    heroEyebrow: d.heroEyebrow || '',
    heroCaption: d.heroCaption || '',
    ratingLabel: d.ratingLabel || '',
    masterRole: d.masterRole || '',
    masterQuoteAuthor: d.masterQuoteAuthor || '',
    priceHighlights: Array.isArray(d.priceHighlights) ? d.priceHighlights : [],
    benefits: Array.isArray(d.benefits) ? d.benefits : [],
    sectionTitles: d.sectionTitles || {},
    heroButtons: Array.isArray(d.heroButtons) ? d.heroButtons : [],
    seo: d.seo || null
  };
}

function transformSiteSettings(site) {
  const d = site || {};
  const contact = d.contact || {};
  const social = d.socialLinks || {};
  return {
    address: contact.address || '',
    phone: contact.phone || '',
    email: contact.email || '',
    hours: contact.openingHours || '',
    coordinates: contact.coordinates || null,
    yandexMapsUrl: contact.yandexMapsUrl || '',
    directions: Array.isArray(contact.directions) ? contact.directions : [],
    social: {
      telegram: social.telegramUrl || '',
      instagram: social.instagramUrl || '',
      whatsapp: social.whatsappUrl || '',
      viber: social.viberUrl || '',
      telegramHandle: social.telegramHandle || '',
      instagramHandle: social.instagramHandle || ''
    },
    studioName: d.studioName || '',
    tagline: d.tagline || '',
    copyright: d.copyrightText || '',
    logo: mediaUrl(d.logo) || '',
    seo: d.seo || null
  };
}

function transformServices(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    name: item.name || '',
    price: item.price ?? 0,
    priceLabel: item.priceLabel || `${item.price ?? 0} Br`,
    description: item.description || '',
    image: mediaUrl(item.image) || config.fallbackImages.service,
    imageAlt: item.image?.alternativeText || item.image?.caption || '',
    sortOrder: item.sortOrder ?? i
  }));
  // server order preserved (no client sort)
}

function transformPortfolio(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    title: item.title || '',
    category: item.category || '',
    tabLabel: item.tabLabel || '',
    before: mediaUrl(item.beforeImage) || config.fallbackImages.portfolio,
    after: mediaUrl(item.afterImage) || config.fallbackImages.portfolio,
    beforeAlt: item.beforeImage?.alternativeText || item.beforeImage?.caption || '',
    afterAlt: item.afterImage?.alternativeText || item.afterImage?.caption || '',
    description: item.description || '',
    sortOrder: item.sortOrder ?? i
  }));
}

function transformGallery(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    src: mediaUrl(item.image) || config.fallbackImages.gallery,
    alt: item.image?.alternativeText || item.alt || '',
    caption: item.caption || '',
    layout: item.layout || 'default',
    sortOrder: item.sortOrder ?? i
  }));
}

function transformMaster(homepage) {
  const d = homepage || {};
  return {
    image: mediaUrl(d.masterImage) || '',
    imageAlt: d.masterImage?.alternativeText || d.masterImage?.caption || '',
    name: d.masterName || '',
    role: d.masterRole || '',
    description: d.masterDescription || '',
    quote: d.masterQuote || '',
    quoteAuthor: d.masterQuoteAuthor || '',
    benefits: Array.isArray(d.benefits) ? d.benefits : []
  };
}

function transformReviews(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    author: item.author || '',
    text: item.reviewText || '',
    rating: item.rating ?? 0,
    date: item.reviewDate ? String(item.reviewDate).split('T')[0] : '',
    sortOrder: item.sortOrder ?? i
  }));
}

function transformTraining(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    title: item.title || '',
    subtitle: item.subtitle || '',
    description: item.description || '',
    duration: item.duration || '',
    price: item.price ?? 0,
    image: mediaUrl(item.image) || '',
    program: Array.isArray(item.program) ? item.program.map(p => p.text || p.description || p).filter(Boolean) : []
  }));
}

function transformFaqs(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item, i) => ({
    id: item.id ?? i + 1,
    documentId: item.documentId,
    question: item.question || '',
    answer: item.answer || '',
    sortOrder: item.sortOrder ?? i
  }));
}

/**
 * loadData(): returns { status, data, errors } where each section has status
 * 'ok' | 'empty' | 'error'. `data` holds normalized sections (flat, no fallback
 * substitution). `wa`/`tg` come from CMS (may be empty string).
 */
export async function loadData() {
  const api = await loadAllData();

  const status = {
    hero: api.homepage.status,
    siteSettings: api.siteSettings.status,
    services: api.services.status,
    portfolio: api.portfolio.status,
    gallery: api.gallery.status,
    master: api.homepage.status,
    reviews: api.reviews.status,
    training: api.training.status,
    faqs: api.faqs.status,
  };
  const errors = {};
  for (const [k, v] of Object.entries(api)) if (v.error) errors[k] = v.error;

  const homepage = api.homepage.data;
  const site = api.siteSettings.data;
  const contacts = transformSiteSettings(site);

  const data = {
    wa: contacts.social.whatsapp || '',
    tg: contacts.social.telegram || '',
    hero: transformHomepage(homepage),
    sectionTitles: (homepage && homepage.sectionTitles) || {},
    services: transformServices(api.services.data),
    portfolio: transformPortfolio(api.portfolio.data),
    gallery: transformGallery(api.gallery.data),
    master: transformMaster(homepage),
    reviews: transformReviews(api.reviews.data),
    training: transformTraining(api.training.data),
    contacts,
    faqs: transformFaqs(api.faqs.data),
    footer: {
      studioName: (site && site.studioName) || '',
      tagline: (site && site.tagline) || '',
      copyright: (site && site.copyrightText) || ''
    },
    seo: { homepage: homepage?.seo || null, site: site?.seo || null }
  };

  return { status, data, errors };
}

export { config };