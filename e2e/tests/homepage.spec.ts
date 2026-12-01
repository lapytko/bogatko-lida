import { test, expect } from './fixtures';

test.describe('Homepage Loading', () => {
  test('should load homepage successfully', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Перманентный макияж в Лиде/);
  });

  test('should show loading overlay initially', async ({ page }) => {
    await page.goto('/');
    const loadingOverlay = page.locator('#loading-overlay');
    await expect(loadingOverlay).toBeVisible({ timeout: 1000 });
    await expect(loadingOverlay).toBeHidden({ timeout: 10000 });
  });

  test('should not have console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      errors.push(err.message);
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const criticalErrors = errors.filter(e =>
      !e.includes('favicon') &&
      !e.includes('net::ERR_') &&
      !e.includes('Failed to load resource') &&
      !e.includes('API.*failed') &&
      !e.includes('fetch') &&
      !e.includes('Connection refused') &&
      !e.includes('net::ERR_CONNECTION_REFUSED') &&
      !e.includes('Loading failed') &&
      !e.includes('HTTP 404') &&
      !e.includes('Not Found')
    );

    if (criticalErrors.length > 0) {
      console.log('Console errors:', criticalErrors);
    }
    expect(criticalErrors.length).toBe(0);
  });

  test('should have correct meta tags for SEO', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Перманент/i);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Екатерин/i);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /Брови|губы|веки/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.png/);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2);
  });

  test('should have proper HTML structure', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('header.shapka')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer.podval')).toBeVisible();
  });
});