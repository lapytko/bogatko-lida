import { test, expect } from './fixtures';

test.describe('Strapi Data Integration', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load data from Strapi API', async ({ page, apiHelper }) => {
    const isHealthy = await apiHelper.checkApiHealth();
    expect(isHealthy).toBe(true);

    const homepage = await apiHelper.getHomepage();
    expect(homepage).toBeTruthy();
    expect(homepage.data).toBeTruthy();
    expect(homepage.data.attributes).toBeTruthy();

    const siteSettings = await apiHelper.getSiteSettings();
    expect(siteSettings).toBeTruthy();
    expect(siteSettings.data).toBeTruthy();
  });

  test('should render services from Strapi', async ({ page, apiHelper }) => {
    const services = await apiHelper.getServices();
    expect(services.data).toBeTruthy();
    expect(Array.isArray(services.data)).toBe(true);
    expect(services.data.length).toBeGreaterThan(0);

    const serviceNames = services.data.map((s: any) => s.attributes.name);
    const expectedServices = ['Брови', 'Губы', 'Веки', 'Исправить старый татуаж', 'Удаление татуажа', 'Ламинирование ресниц'];

    for (const name of expectedServices) {
      expect(serviceNames).toContain(name);
    }

    const renderedServices = page.locator('.zona h3');
    const count = await renderedServices.count();
    expect(count).toBeGreaterThanOrEqual(expectedServices.length);
  });

  test('should render portfolio from Strapi', async ({ page, apiHelper }) => {
    const portfolio = await apiHelper.getPortfolio();
    expect(portfolio.data).toBeTruthy();
    expect(Array.isArray(portfolio.data)).toBe(true);
    expect(portfolio.data.length).toBeGreaterThan(0);

    const tabs = page.locator('.vkl button');
    await expect(tabs).toHaveCount(5);
  });

  test('should render gallery from Strapi', async ({ page, apiHelper }) => {
    const gallery = await apiHelper.getGallery();
    expect(gallery.data).toBeTruthy();
    expect(Array.isArray(gallery.data)).toBe(true);
    expect(gallery.data.length).toBeGreaterThan(0);

    const figures = page.locator('.galereya figure');
    await expect(figures).toHaveCount(5);
  });

  test('should render reviews from Strapi', async ({ page, apiHelper }) => {
    const reviews = await apiHelper.getReviews();
    expect(reviews.data).toBeTruthy();
    expect(Array.isArray(reviews.data)).toBe(true);
    expect(reviews.data.length).toBeGreaterThan(0);

    const renderedReviews = page.locator('.otzyv');
    await expect(renderedReviews).toHaveCount(4);
  });

  test('should render training from Strapi', async ({ page, apiHelper }) => {
    const training = await apiHelper.getTraining();
    expect(training.data).toBeTruthy();
    expect(Array.isArray(training.data)).toBe(true);
    expect(training.data.length).toBeGreaterThan(0);

    const renderedTraining = page.locator('.kursy .kurs');
    await expect(renderedTraining).toHaveCount(3);
  });

  test('should render FAQs from Strapi', async ({ page, apiHelper }) => {
    const faqs = await apiHelper.getFaqs();
    expect(faqs.data).toBeTruthy();
    expect(Array.isArray(faqs.data)).toBe(true);
    expect(faqs.data.length).toBeGreaterThan(0);

    const renderedFaqs = page.locator('.voprosy details');
    await expect(renderedFaqs).toHaveCount(6);
  });

  test('should render site settings in contacts', async ({ page, apiHelper }) => {
    const siteSettings = await apiHelper.getSiteSettings();
    expect(siteSettings.data).toBeTruthy();

    const contacts = siteSettings.data.attributes.contact;
    expect(contacts).toBeTruthy();
    expect(contacts.address).toContain('Лида');
    expect(contacts.phone).toContain('375');

    const social = siteSettings.data.attributes.socialLinks;
    expect(social.telegramUrl).toBe('https://t.me/katja_lami');
    expect(social.whatsappUrl).toBe('https://wa.me/375298516756');
  });

  test('should render homepage hero data', async ({ page, apiHelper }) => {
    const homepage = await apiHelper.getHomepage();
    const attrs = homepage.data.attributes;

    expect(attrs.heroTitle).toContain('Брови');
    expect(attrs.heroTitle).toContain('губы');
    expect(attrs.masterName).toBe('Екатерина');
    expect(attrs.rating).toBe(4.7);
  });

  test('should handle missing images gracefully', async ({ page, apiHelper }) => {
    const portfolio = await apiHelper.getPortfolio();

    for (const item of portfolio.data) {
      const attrs = item.attributes;
      if (!attrs.beforeImage || !attrs.afterImage) {
        const renderedBefore = page.locator('.shtorka .do');
        const renderedAfter = page.locator('.shtorka .posle');
        await expect(renderedBefore).toBeVisible();
        await expect(renderedAfter).toBeVisible();
      }
    }
  });

  test('API should return proper CORS headers', async ({ page }) => {
    const response = await page.request.get('http://localhost:1337/api/services');
    expect(response.ok()).toBe(true);

    const corsHeader = response.headers()['access-control-allow-origin'];
    expect(corsHeader).toBeTruthy();
  });

  test('API should return JSON content type', async ({ page }) => {
    const response = await page.request.get('http://localhost:1337/api/services');
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
  });
});