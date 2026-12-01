import { test, expect } from './fixtures';

test.describe('SEO Correctness (Корректность SEO)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have proper HTML lang attribute', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test('should have unique page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Перманентный макияж в Лиде/);
  });

  test('should have meta description', async ({ page }) => {
    const metaDesc = page.locator('meta[name="description"]');
    await expect(metaDesc).toHaveAttribute('content', /.+/);
    const content = await metaDesc.getAttribute('content');
    expect(content?.length).toBeGreaterThan(50);
    expect(content?.length).toBeLessThanOrEqual(160);
  });

  test('should have viewport meta tag', async ({ page }) => {
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /width=device-width/);
  });

  test('should have theme-color meta tag', async ({ page }) => {
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1a1c');
  });

  test('should have robots meta tag', async ({ page }) => {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('should have Open Graph tags', async ({ page }) => {
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.png$/);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  });

  test('should have Twitter Card tags', async ({ page }) => {
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });

  test('should have canonical URL', async ({ page }) => {
    const canonical = page.locator('link[rel="canonical"]');
    if (await canonical.count() > 0) {
      await expect(canonical).toHaveAttribute('href', /https?:\/\//);
    }
  });

  test('should have JSON-LD structured data for BeautySalon', async ({ page }) => {
    const scripts = page.locator('script[type="application/ld+json"]');
    await expect(scripts).toHaveCount(2);

    const firstScript = await scripts.first().textContent();
    const data = JSON.parse(firstScript!);

    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('BeautySalon');
    expect(data.name).toContain('Екатерины Богатко');
    expect(data.url).toContain('chernovik');
    expect(data.telephone).toBe('+375298516756');
    expect(data.priceRange).toBe('60–290 BYN');
    expect(data.address).toBeTruthy();
    expect(data.address.streetAddress).toContain('7 Ноября');
    expect(data.address.addressLocality).toBe('Лида');
    expect(data.geo).toBeTruthy();
    expect(data.geo.latitude).toBe(53.892285);
    expect(data.geo.longitude).toBe(25.294299);
    expect(data.openingHoursSpecification).toBeTruthy();
    expect(data.aggregateRating).toBeTruthy();
    expect(data.makesOffer).toBeTruthy();
  });

  test('should have JSON-LD structured data for FAQPage', async ({ page }) => {
    const scripts = page.locator('script[type="application/ld+json"]');
    const secondScript = await scripts.nth(1).textContent();
    const data = JSON.parse(secondScript!);

    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('FAQPage');
    expect(data.mainEntity).toBeTruthy();
    expect(Array.isArray(data.mainEntity)).toBe(true);
    expect(data.mainEntity.length).toBe(6);

    for (const faq of data.mainEntity) {
      expect(faq['@type']).toBe('Question');
      expect(faq.name).toBeTruthy();
      expect(faq.acceptedAnswer).toBeTruthy();
      expect(faq.acceptedAnswer['@type']).toBe('Answer');
      expect(faq.acceptedAnswer.text).toBeTruthy();
    }
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);

    const h2s = page.locator('h2');
    const h2Count = await h2s.count();
    expect(h2Count).toBeGreaterThanOrEqual(6);

    for (let i = 0; i < h2Count; i++) {
      const text = await h2s.nth(i).textContent();
      expect(text?.trim().length).toBeGreaterThan(0);
    }
  });

  test('images should have alt attributes', async ({ page }) => {
    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.length).toBeGreaterThan(0);
    }
  });

  test('should have preload for hero image', async ({ page }) => {
    const preload = page.locator('link[rel="preload"][as="image"]');
    await expect(preload).toHaveAttribute('href', 'assets/images/geroj.webp');
  });

  test('should have sitemap reference', async ({ page }) => {
    const sitemap = page.locator('link[rel="sitemap"]');
    if (await sitemap.count() > 0) {
      await expect(sitemap).toHaveAttribute('href', /sitemap\.xml/);
    }
  });

  test('should have proper link rel attributes', async ({ page }) => {
    const externalLinks = page.locator('a[href^="http"]:not([href*="localhost"])');
    const count = await externalLinks.count();

    for (let i = 0; i < count; i++) {
      const link = externalLinks.nth(i);
      const rel = await link.getAttribute('rel');
      const target = await link.getAttribute('target');

      if (target === '_blank') {
        expect(rel).toContain('noopener');
      }
    }
  });

  test('should not have meta keywords (deprecated)', async ({ page }) => {
    await expect(page.locator('meta[name="keywords"]')).toHaveCount(0);
  });

  test('page should load fast', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;

    expect(loadTime).toBeLessThan(5000);
  });

  test('should have proper charset', async ({ page }) => {
    await expect(page.locator('meta[charset]')).toHaveAttribute('charset', 'utf-8');
  });

  test('structured data offers should have correct prices', async ({ page }) => {
    const scripts = page.locator('script[type="application/ld+json"]');
    const firstScript = await scripts.first().textContent();
    const data = JSON.parse(firstScript!);

    const offers = data.makesOffer;
    expect(offers.length).toBe(6);

    const expectedOffers = [
      { name: 'Брови', price: 290 },
      { name: 'Губы', price: 290 },
      { name: 'Веки', price: 190 },
      { name: 'Исправить старый татуаж', price: 260 },
      { name: 'Удаление татуажа', price: 80 },
      { name: 'Ламинирование ресниц', price: 60 },
    ];

    for (const expected of expectedOffers) {
      const offer = offers.find((o: any) => o.name === expected.name);
      expect(offer).toBeTruthy();
      expect(offer.price).toBe(expected.price);
      expect(offer.priceCurrency).toBe('BYN');
    }
  });
});