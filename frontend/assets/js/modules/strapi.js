// Strapi 5 normalization + media helpers. Single source of truth for media URLs.
import { config } from './config.js';

// Absolute origin of the Strapi server (no trailing slash), e.g. http://localhost:1337
function mediaOrigin() {
  try {
    return new URL(config.apiBaseUrl).origin;
  } catch {
    return config.apiBaseUrl.replace('/api', '');
  }
}

/**
 * Resolve a Strapi 5 media object/string to an absolute URL.
 * Accepts: string, {url, formats}, null/undefined.
 * Returns absolute URL string or null.
 */
export function mediaUrl(media) {
  if (!media) return null;
  if (typeof media === 'string') return media;
  const url = media.url;
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  return `${mediaOrigin()}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * Build a srcset string from a Strapi 5 media object's formats (small/medium/large + original).
 * Returns undefined if no usable formats.
 */
export function srcset(media) {
  if (!media || typeof media !== 'object' || !media.formats) return undefined;
  const parts = [];
  const order = ['small', 'medium', 'large'];
  for (const key of order) {
    const f = media.formats[key];
    if (f && f.url) parts.push(`${mediaUrl(f)} ${f.width || ''}w`.trim());
  }
  if (media.url) parts.push(`${mediaUrl(media)} ${media.width || ''}w`.trim());
  return parts.length ? parts.join(', ') : undefined;
}

/**
 * Normalize a single Strapi 5 entry: flat object, keeps id + documentId.
 * No `attributes` unwrapping (Strapi 5 is flat).
 */
export function normalizeEntry(entry) {
  if (!entry || typeof entry !== 'object') return entry;
  // Already flat in Strapi 5; return a shallow copy preserving id/documentId.
  return { ...entry };
}

/**
 * Normalize a list response {data:[...]} or {results:[...]} into an array of flat entries.
 */
export function normalizeList(response) {
  const arr = Array.isArray(response) ? response : (response?.data ?? response?.results ?? []);
  return Array.isArray(arr) ? arr.map(normalizeEntry) : [];
}