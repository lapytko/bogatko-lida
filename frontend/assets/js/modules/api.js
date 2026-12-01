import { config } from './config.js';
import { normalizeEntry, normalizeList } from './strapi.js';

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

// Single request with AbortController timeout + one retry. No undeclared vars.
async function request(path, params = {}, retries = 1) {
  const url = buildUrl(path, params);
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.requestTimeout);
    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status} ${response.statusText}: ${errorText}`);
      }
      return await response.json();
    } catch (err) {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        err = new Error(`Request timeout after ${config.requestTimeout}ms: ${url}`);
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

// Per-source fetch wrapper returning { status, data, error }.
async function source(name, path, params, pick) {
  try {
    const json = await request(path, params);
    const data = pick(json);
    const empty = data == null || (Array.isArray(data) && data.length === 0);
    logger.log(`${name} loaded`, empty ? '(empty)' : '');
    return { status: empty ? 'empty' : 'ok', data, error: null };
  } catch (err) {
    logger.error(`${name} failed:`, err.message);
    return { status: 'error', data: null, error: err.message };
  }
}

const POP = {
  homepage: {
    'populate[heroImage]': 'true',
    'populate[masterImage]': 'true',
    'populate[heroButtons]': 'true',
    'populate[benefits][populate]': 'icon',
    'populate[sectionTitles]': 'true',
    'populate[seo][populate]': 'ogImage',
  },
  siteSetting: {
    'populate[logo]': 'true',
    'populate[contact][populate]': 'coordinates',
    'populate[socialLinks]': 'true',
    'populate[seo][populate]': 'ogImage',
  },
};

export async function getHomepage() {
  return source('Homepage', '/homepage', POP.homepage, j => normalizeEntry(j?.data));
}
export async function getSiteSettings() {
  return source('SiteSettings', '/site-setting', POP.siteSetting, j => normalizeEntry(j?.data));
}
export async function getServices() {
  return source('Services', '/services', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc',
    'populate[image]': 'true', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}
export async function getPortfolioWorks() {
  return source('Portfolio', '/portfolio-works', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc',
    'populate[beforeImage]': 'true', 'populate[afterImage]': 'true', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}
export async function getGalleryImages() {
  return source('Gallery', '/gallery-images', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc',
    'populate[image]': 'true', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}
export async function getReviews() {
  return source('Reviews', '/reviews', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc,reviewDate:desc', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}
export async function getTrainingCourses() {
  return source('Training', '/training-courses', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc',
    'populate[image]': 'true', 'populate[program]': 'true', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}
export async function getFaqs() {
  return source('Faqs', '/faqs', {
    'filters[isActive][$eq]': 'true', sort: 'sortOrder:asc', 'pagination[pageSize]': 50,
  }, j => normalizeList(j));
}

// Parallel independent load; one failure does not affect others.
export async function loadAllData() {
  const [homepage, siteSettings, services, portfolio, gallery, reviews, training, faqs] = await Promise.all([
    getHomepage(), getSiteSettings(), getServices(), getPortfolioWorks(),
    getGalleryImages(), getReviews(), getTrainingCourses(), getFaqs(),
  ]);
  return { homepage, siteSettings, services, portfolio, gallery, reviews, training, faqs };
}

export { config, logger, buildUrl };
// Backwards-compat re-export (single implementation now lives in strapi.js)
export { mediaUrl as getImageUrl } from './strapi.js';