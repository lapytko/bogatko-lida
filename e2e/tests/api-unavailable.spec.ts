import { test, expect } from './fixtures';

test.describe('API Unavailable Handling (Недоступность API)', () => {
  test('should handle Strapi being completely down', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toHaveClass(/api-error/);
    await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });

    const heroTitle = page.locator('.geroj h1');
    await expect(heroTitle).toContainText('Брови, губы и&nbsp;стрелки');

    const services = page.locator('.zona');
    await expect(services).toHaveCount(6);
  });

  test('should handle API timeout', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', async route => {
      await new Promise(resolve => setTimeout(resolve, 10000));
      route.abort('timedout');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle', { timeout: 15000 });

    await expect(page.locator('body')).toHaveClass(/api-error/);
    await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 15000 });
  });

  test('should handle 500 errors from API', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toHaveClass(/api-error/);
    await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });
  });

  test('should handle 404 errors from API', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Not Found' }),
      });
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toHaveClass(/api-error/);
  });

  test('should handle partial API failures', async ({ page }) => {
    await page.route('http://localhost:1337/api/services', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toHaveClass(/api-error/);

    const services = page.locator('.zona');
    await expect(services).toHaveCount(6);
  });

  test('should handle network offline', async ({ page }) => {
    await page.setOffline(true);

    await page.goto('/');
    await page.waitForLoadState('networkidle', { timeout: 10000 });

    await expect(page.locator('body')).toHaveClass(/api-error/);
    await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });

    await page.setOffline(false);
  });

  test('should recover when API comes back', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toHaveClass(/api-error/);

    await page.unroute('http://localhost:1337/api/**');
    await page.reload();
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).not.toHaveClass(/api-error/);
  });

  test('should show fallback data even with API errors', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const heroTitle = page.locator('.geroj h1');
    await expect(heroTitle).toContainText('Брови');

    const services = page.locator('.zona');
    await expect(services).toHaveCount(6);

    const portfolioTabs = page.locator('.vkl button');
    await expect(portfolioTabs).toHaveCount(5);
  });

  test('calculator should work without API', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.locator('.zona input[data-imya="Брови"]').check();
    await expect(page.locator('#itog')).toContainText('от 290 Br');
  });

  test('WhatsApp/Telegram links should work without API', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('#wa')).toHaveAttribute('href', /wa\.me\/375298516756/);
    await expect(page.locator('#tg')).toHaveAttribute('href', 'https://t.me/katja_lami');
  });

  test('navigation should work without API', async ({ page }) => {
    await page.route('http://localhost:1337/api/**', route => {
      route.abort('connectionrefused');
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await page.locator('.menu a:has-text("Контакты")').click();
    await expect(page.locator('section#kontakty')).toBeInViewport();
  });
});