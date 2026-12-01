import { config } from './config.js';

const logger = {
  log: (...args) => console.log('[API]', new Date().toISOString(), ...args),
  warn: (...args) => console.warn('[API WARN]', new Date().toISOString(), ...args),
  error: (...args) => console.error('[API ERROR]', new Date().toISOString(), ...args)
};

function buildUrl(endpoint, params = {}) {
  const url = new URL(`${config.apiBaseUrl}${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });
  return url.toString();
}

function getImageUrl(media) {
  if (!media) return null;
  if (typeof media === 'string') return media;
  if (media.url) {
    const url = media.url.startsWith('http') ? media.url : `${config.apiBaseUrl.replace('/api', '')}${media.url}`;
    return url;
  }
  return null;
}

function getImageUrls(mediaArray) {
  if (!Array.isArray(mediaArray)) return [];
  return mediaArray.map(getImageUrl).filter(Boolean);
}

function safeText(text, fallback = '') {
  if (text === null || text === undefined) return fallback;
  return String(text).trim() || fallback;
}

function safeHtml(html, fallback = '') {
  if (!html) return fallback;
  return String(html).trim() || fallback;
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`${label}: timeout after ${ms}ms`)), ms))
  ]);
}

async function fetchWithRetry(url, options = {}, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), config.requestTimeout);
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status} ${response.statusText}: ${errorText}`);
      }
      return await response.json();
    } catch (err) {
      if (err.name === 'AbortError') {
        err = new Error(`${label || 'Request'}: timeout after ${config.requestTimeout}ms`);
      }
      if (attempt === retries) {
        logger.error(`Failed after ${retries + 1} attempts:`, err.message);
        throw err;
      }
      logger.warn(`Attempt ${attempt + 1} failed, retrying:`, err.message);
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}

export async function getHomepage() {
  try {
    const url = buildUrl('/homepage', {
      'populate': '*'
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getHomepage');
    logger.log('Homepage loaded');
    return data?.data || null;
  } catch (err) {
    logger.error('getHomepage failed:', err);
    return null;
  }
}

export async function getSiteSettings() {
  try {
    const url = buildUrl('/site-setting', {
      'populate': '*'
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getSiteSettings');
    logger.log('Site settings loaded');
    return data?.data || null;
  } catch (err) {
    logger.error('getSiteSettings failed:', err);
    return null;
  }
}

export async function getServices() {
  try {
    const url = buildUrl('/services', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc',
      'populate[image]': '*',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getServices');
    logger.log('Services loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getServices failed:', err);
    return [];
  }
}

export async function getPortfolioWorks() {
  try {
    const url = buildUrl('/portfolio-works', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc',
      'populate[beforeImage]': '*',
      'populate[afterImage]': '*',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getPortfolioWorks');
    logger.log('Portfolio works loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getPortfolioWorks failed:', err);
    return [];
  }
}

export async function getGalleryImages() {
  try {
    const url = buildUrl('/gallery-images', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc',
      'populate[image]': '*',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getGalleryImages');
    logger.log('Gallery images loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getGalleryImages failed:', err);
    return [];
  }
}

export async function getReviews() {
  try {
    const url = buildUrl('/reviews', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc,reviewDate:desc',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getReviews');
    logger.log('Reviews loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getReviews failed:', err);
    return [];
  }
}

export async function getTrainingCourses() {
  try {
    const url = buildUrl('/training-courses', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc',
      'populate[image]': '*',
      'populate[program]': '*',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getTrainingCourses');
    logger.log('Training courses loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getTrainingCourses failed:', err);
    return [];
  }
}

export async function getFaqs() {
  try {
    const url = buildUrl('/faqs', {
      'filters[isActive][$eq]': 'true',
      'sort': 'sortOrder:asc',
      'pagination[pageSize]': 50
    });
    const data = await withTimeout(fetchWithRetry(url), config.requestTimeout, 'getFaqs');
    logger.log('FAQs loaded:', data?.data?.length || 0);
    return data?.data || [];
  } catch (err) {
    logger.error('getFaqs failed:', err);
    return [];
  }
}

export async function loadAllData() {
  const [homepage, siteSettings, services, portfolio, gallery, reviews, training, faqs] = await Promise.allSettled([
    getHomepage(),
    getSiteSettings(),
    getServices(),
    getPortfolioWorks(),
    getGalleryImages(),
    getReviews(),
    getTrainingCourses(),
    getFaqs()
  ]);

  return {
    homepage: homepage.status === 'fulfilled' ? homepage.value : null,
    siteSettings: siteSettings.status === 'fulfilled' ? siteSettings.value : null,
    services: services.status === 'fulfilled' ? services.value : [],
    portfolio: portfolio.status === 'fulfilled' ? portfolio.value : [],
    gallery: gallery.status === 'fulfilled' ? gallery.value : [],
    reviews: reviews.status === 'fulfilled' ? reviews.value : [],
    training: training.status === 'fulfilled' ? training.value : [],
    faqs: faqs.status === 'fulfilled' ? faqs.value : []
  };
}

export { config, logger, buildUrl, getImageUrl, getImageUrls, safeText, safeHtml, withTimeout };