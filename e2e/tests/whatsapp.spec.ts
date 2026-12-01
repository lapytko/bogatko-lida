import { test, expect } from './fixtures';

test.describe('WhatsApp Link Formation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have correct base WhatsApp URL', async ({ page }) => {
    const waLink = page.locator('#wa');
    await expect(waLink).toHaveAttribute('href', /^https:\/\/wa\.me\/375298516756/);
  });

  test('should update WhatsApp link when services selected', async ({ page }) => {
    const waLink = page.locator('#wa');

    await page.locator('.zona input[data-imya="Брови"]').check();
    await page.locator('.zona input[data-imya="Губы"]').check();

    const href = await waLink.getAttribute('href');
    expect(href).toContain('wa.me/375298516756');
    expect(href).toContain('text=');

    const decodedText = decodeURIComponent(href!.split('text=')[1]);
    expect(decodedText).toContain('Здравствуйте, Екатерина!');
    expect(decodedText).toContain('бесплатную консультацию');
    expect(decodedText).toContain('брови, губы');
    expect(decodedText).toContain('Когда есть свободное время?');
  });

  test('should include only selected services in WhatsApp text', async ({ page }) => {
    const waLink = page.locator('#wa');

    await page.locator('.zona input[data-imya="Веки"]').check();

    const href = await waLink.getAttribute('href');
    const decodedText = decodeURIComponent(href!.split('text=')[1]);

    expect(decodedText).toContain('веки');
    expect(decodedText).not.toContain('брови');
    expect(decodedText).not.toContain('губы');
  });

  test('should have proper URL encoding', async ({ page }) => {
    const waLink = page.locator('#wa');

    await page.locator('.zona input[data-imya="Исправить старый татуаж"]').check();

    const href = await waLink.getAttribute('href');
    expect(href).not.toContain(' ');
    expect(href).toContain('%');
  });

  test('WhatsApp link should open in new tab', async ({ page }) => {
    const waLink = page.locator('#wa');
    await expect(waLink).toHaveAttribute('target', '_blank');
    await expect(waLink).toHaveAttribute('rel', 'noopener');
  });

  test('should work with no services selected', async ({ page }) => {
    const waLink = page.locator('#wa');

    const href = await waLink.getAttribute('href');
    const decodedText = decodeURIComponent(href!.split('text=')[1]);

    expect(decodedText).toContain('Здравствуйте, Екатерина!');
    expect(decodedText).toContain('бесплатную консультацию');
    expect(decodedText).toContain('Когда есть свободное время?');
    expect(decodedText).not.toContain(':'); // No services listed
  });

  test('should include correct phone number in WhatsApp URL', async ({ page }) => {
    const waLink = page.locator('#wa');
    const href = await waLink.getAttribute('href');
    expect(href).toContain('375298516756');
  });
});