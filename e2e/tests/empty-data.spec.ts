import { test, expect } from './fixtures';
import { DbHelper } from './fixtures';

test.describe('Empty Data Handling (Отсутствие опубликованных данных)', () => {
  let dbHelper: DbHelper;

  test.beforeAll(async () => {
    dbHelper = new DbHelper();
  });

  test.beforeEach(async ({ page }) => {
    await dbHelper.resetDatabase();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should show fallback data when API returns empty', async ({ page }) => {
    const heroTitle = page.locator('.geroj h1');
    await expect(heroTitle).toContainText('Брови, губы и&nbsp;стрелки, которые <em>не&nbsp;нужно рисовать</em> по&nbsp;утрам');

    const services = page.locator('.zona');
    await expect(services).toHaveCount(6);

    const portfolioTabs = page.locator('.vkl button');
    await expect(portfolioTabs).toHaveCount(5);
  });

  test('should show fallback hero image', async ({ page }) => {
    const heroImg = page.locator('.geroj-foto img');
    await expect(heroImg).toHaveAttribute('src', 'assets/images/geroj.webp');
  });

  test('should show fallback service images', async ({ page }) => {
    const serviceImages = page.locator('.zona img');
    const count = await serviceImages.count();

    for (let i = 0; i < count; i++) {
      const src = await serviceImages.nth(i).getAttribute('src');
      expect(src).toContain('assets/images/');
    }
  });

  test('should show fallback portfolio images', async ({ page }) => {
    const beforeImg = page.locator('.shtorka .do');
    const afterImg = page.locator('.shtorka .posle');

    await expect(beforeImg).toHaveAttribute('src', /assets\/images\/p\d+-do\.webp/);
    await expect(afterImg).toHaveAttribute('src', /assets\/images\/p\d+-posle\.webp/);
  });

  test('should show fallback gallery images', async ({ page }) => {
    const galleryImages = page.locator('.galereya img');
    const count = await galleryImages.count();

    for (let i = 0; i < count; i++) {
      const src = await galleryImages.nth(i).getAttribute('src');
      expect(src).toContain('assets/images/');
    }
  });

  test('should show fallback master image', async ({ page }) => {
    const masterImg = page.locator('#master figure img');
    await expect(masterImg).toHaveAttribute('src', 'assets/images/master.webp');
  });

  test('should show fallback reviews', async ({ page }) => {
    const reviews = page.locator('.otzyv');
    await expect(reviews).toHaveCount(4);
  });

  test('should show fallback training', async ({ page }) => {
    const training = page.locator('.kursy .kurs');
    await expect(training).toHaveCount(3);
  });

  test('should show fallback FAQs', async ({ page }) => {
    const faqs = page.locator('.voprosy details');
    await expect(faqs).toHaveCount(6);
  });

  test('should show fallback contacts', async ({ page }) => {
    const address = page.locator('#kontakty h2');
    await expect(address).toContainText('Лида, ул. 7 Ноября, 8к1');

    const phone = page.locator('.svyaz a[href^="tel:"] small');
    await expect(phone.first()).toContainText('+375 29 851-67-56');
  });

  test('calculator should work with fallback prices', async ({ page }) => {
    await page.locator('.zona input[data-imya="Брови"]').check();
    await expect(page.locator('#itog')).toContainText('от 290 Br');

    await page.locator('.zona input[data-imya="Губы"]').check();
    await expect(page.locator('#itog')).toContainText('от 580 Br');
  });

  test('WhatsApp link should work with fallback', async ({ page }) => {
    const waLink = page.locator('#wa');
    const href = await waLink.getAttribute('href');
    expect(href).toContain('wa.me/375298516756');
  });

  test('Telegram link should work with fallback', async ({ page }) => {
    const tgLink = page.locator('#tg');
    await expect(tgLink).toHaveAttribute('href', 'https://t.me/katja_lami');
  });

  test('should not show loading overlay indefinitely', async ({ page }) => {
    const loadingOverlay = page.locator('#loading-overlay');
    await expect(loadingOverlay).toBeVisible({ timeout: 1000 });
    await expect(loadingOverlay).toBeHidden({ timeout: 10000 });
  });

  test('should not have API error state', async ({ page }) => {
    await expect(page.locator('body')).not.toHaveClass(/api-error/);
  });

  test('SEO meta tags should have fallback values', async ({ page }) => {
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /перmanent/i);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Екатерин/i);
  });

  test('structured data should have fallback values', async ({ page }) => {
    const ldJson = page.locator('script[type="application/ld+json"]');
    await expect(ldJson).toHaveCount(2);

    const firstScript = await ldJson.first().textContent();
    const data = JSON.parse(firstScript!);
    expect(data['@type']).toBe('BeautySalon');
    expect(data.name).toContain('Екатерины Богатко');
  });
});