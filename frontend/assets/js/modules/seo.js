// SEO/Meta helpers: set OG tags, structured data, alt text from CMS
import { esc, inline, rich } from './safe.js';

function setMeta(name, content) {
  if (!content) return;
  const meta = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
  if (meta) {
    meta.setAttribute('content', content);
  }
}

function setOG(property, content) {
  if (!content) return;
  const meta = document.querySelector(`meta[property="og:${property}"]`);
  if (meta) {
    meta.setAttribute('content', content);
  }
}

export function updateMetaFromCMS(data) {
  const seo = data.seo?.homepage || data.seo?.site || {};
  const site = seo;
  const hero = data.hero || {};
  const contacts = data.contacts || {};

  // page title
  if (site.metaTitle) document.title = esc(site.metaTitle);
  // meta description
  if (site.metaDescription) setMeta('description', site.metaDescription);
  // canonical
  if (site.canonicalUrl) {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = site.canonicalUrl;
  }
  // noindex
  if (site.noIndex) {
    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    meta.content = 'noindex';
  }

  // Open Graph
  if (site.metaTitle) setOG('title', esc(site.metaTitle));
  if (site.metaDescription) setOG('description', esc(site.metaDescription));
  if (site.ogImage) {
    const url = typeof site.ogImage === 'string' ? site.ogImage : site.ogImage.url;
    if (url) setOG('image', url);
  }
  if (site.metaTitle) setOG('site_name', esc(site.metaTitle));
  setOG('type', 'website');

  // Twitter Card (fallback to OG)
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle && site.metaTitle) twitterTitle.content = esc(site.metaTitle);
  const twitterDesc = document.querySelector('meta[name="twitter:description"]');
  if (twitterDesc && site.metaDescription) twitterDesc.content = esc(site.metaDescription);
  const twitterImg = document.querySelector('meta[name="twitter:image"]');
  if (twitterImg && site.ogImage) {
    const url = typeof site.ogImage === 'string' ? site.ogImage : site.ogImage.url;
    if (url) twitterImg.content = url;
  }

  // JSON-LD structured data - rebuild from CMS
  updateStructuredData(data);
}

function updateStructuredData(data) {
  const seo = data.seo?.homepage || data.seo?.site || {};
  const hero = data.hero || {};
  const contacts = data.contacts || {};
  const services = data.services || [];
  const faqs = data.faqs || [];

  // Remove existing ld+json scripts (keep only the first if we want, but rebuild all)
  const existing = document.querySelectorAll('script[type="application/ld+json"]');
  existing.forEach(s => s.remove());

  // 1. BeautySalon / LocalBusiness
  const business = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: seo.metaTitle || 'Студия перманентного макияжа Екатерины Богатко',
    url: seo.canonicalUrl || 'https://maltode.github.io/chernovik/bogatko-lida/',
    image: hero.image || '',
    telephone: contacts.phone || '+375298516756',
    priceRange: '60–290 BYN',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contacts.address || 'ул. 7 Ноября, 8к1',
      addressLocality: 'Лида',
      addressRegion: 'Гродненская область',
      addressCountry: 'BY'
    },
    geo: contacts.coordinates ? {
      '@type': 'GeoCoordinates',
      latitude: contacts.coordinates.lat,
      longitude: contacts.coordinates.lng
    } : {
      '@type': 'GeoCoordinates',
      latitude: 53.892285,
      longitude: 25.294299
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '11:00',
      closes: '20:00'
    }],
    aggregateRating: (hero.rating && hero.ratingCount) ? {
      '@type': 'AggregateRating',
      ratingValue: hero.rating,
      ratingCount: hero.ratingCount,
      reviewCount: data.reviews?.length || 6
    } : undefined,
    sameAs: [
      contacts.social?.telegram || 'https://t.me/katja_lami',
      contacts.social?.instagram || 'https://www.instagram.com/ekarerina_bogatko_pm',
      contacts.yandexMapsUrl || 'https://yandex.ru/maps/org/56931972974/'
    ].filter(Boolean),
    makesOffer: services.map(s => ({
      '@type': 'Offer',
      name: s.name,
      price: s.price,
      priceCurrency: 'BYN'
    }))
  };

  // Clean undefined
  function clean(obj) {
    if (Array.isArray(obj)) return obj.map(clean).filter(v => v !== undefined && v !== null);
    if (obj && typeof obj === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(obj)) {
        const cv = clean(v);
        if (cv !== undefined && cv !== null && !(Array.isArray(cv) && cv.length === 0)) {
          out[k] = cv;
        }
      }
      return Object.keys(out).length ? out : undefined;
    }
    return obj;
  }

  const ldBusiness = clean(business);
  if (ldBusiness) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ldBusiness);
    document.head.appendChild(script);
  }

  // 2. FAQPage
  if (faqs.length) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer
        }
      }))
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);
  }
}

// Alt text helper for media objects
export function altFromMedia(media, fallback = '') {
  if (!media) return fallback;
  if (typeof media === 'string') return fallback;
  return media.alternativeText || media.caption || fallback;
}