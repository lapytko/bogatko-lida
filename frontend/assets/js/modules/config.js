function getApiBaseUrl() {
  const meta = document.querySelector('meta[name="api-base-url"]');
  return meta?.content || 'http://localhost:1337/api';
}

export const config = {
  get apiBaseUrl() { return getApiBaseUrl(); },
  requestTimeout: 8000,
  fallbackImages: {
    hero: 'assets/images/geroj.webp',
    service: 'assets/images/z-brovi.webp',
    portfolio: 'assets/images/p29-do.webp',
    gallery: 'assets/images/g1.webp',
    master: 'assets/images/master.webp',
    review: 'assets/images/g1.webp',
    training: 'assets/images/g1.webp',
    logo: 'assets/images/geroj.webp'
  }
};