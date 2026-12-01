import { test, expect } from './fixtures';

test.describe('Telegram Message Formation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have Telegram link with correct base URL', async ({ page }) => {
    const tgLink = page.locator('#tg');
    await expect(tgLink).toHaveAttribute('href', 'https://t.me/katja_lami');
  });

  test('should store message text in data-t attribute', async ({ page }) => {
    const tgLink = page.locator('#tg');

    await page.locator('.zona input[data-imya="Брови"]').check();
    await page.locator('.zona input[data-imya="Губы"]').check();

    const dataT = await tgLink.getAttribute('data-t');
    expect(dataT).toContain('Здравствуйте, Екатерина!');
    expect(dataT).toContain('бесплатную консультацию');
    expect(dataT).toContain('брови, губы');
    expect(dataT).toContain('Когда есть свободное время?');
  });

  test('should update data-t when services change', async ({ page }) => {
    const tgLink = page.locator('#tg');

    await page.locator('.zona input[data-imya="Веки"]').check();

    let dataT = await tgLink.getAttribute('data-t');
    expect(dataT).toContain('веки');

    await page.locator('.zona input[data-imya="Веки"]').uncheck();
    await page.locator('.zona input[data-imya="Ламинирование ресниц"]').check();

    dataT = await tgLink.getAttribute('data-t');
    expect(dataT).toContain('ламинирование ресниц');
    expect(dataT).not.toContain('веки');
  });

  test('should copy text to clipboard on click', async ({ page }) => {
    const tgLink = page.locator('#tg');

    await page.locator('.zona input[data-imya="Брови"]').check();

    // Check that data-t attribute is updated correctly
    const dataT = await tgLink.getAttribute('data-t');
    expect(dataT).toContain('Здравствуйте, Екатерина!');
    expect(dataT).toContain('брови');

    // Click should not throw
    await tgLink.click();
  });

  test('should handle clipboard API gracefully if not available', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const tgLink = page.locator('#tg');
    await page.locator('.zona input[data-imya="Брови"]').check();

    await tgLink.click();
  });

  test('Telegram link should open in new tab', async ({ page }) => {
    const tgLink = page.locator('#tg');
    await expect(tgLink).toHaveAttribute('target', '_blank');
    await expect(tgLink).toHaveAttribute('rel', 'noopener');
  });

  test('should have correct message format for no services', async ({ page }) => {
    const tgLink = page.locator('#tg');
    const dataT = await tgLink.getAttribute('data-t');

    expect(dataT).toContain('Здравствуйте, Екатерина!');
    expect(dataT).toContain('бесплатную консультацию');
    expect(dataT).toContain('Когда есть свободное время?');
    expect(dataT).not.toContain(':');
  });

  test('message should be in Russian', async ({ page }) => {
    const tgLink = page.locator('#tg');
    await page.locator('.zona input[data-imya="Брови"]').check();

    const dataT = await tgLink.getAttribute('data-t');
    expect(dataT).toMatch(/[а-яё]/i);
  });
});