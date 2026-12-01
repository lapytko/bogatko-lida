import { test, expect } from './fixtures';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('header navigation should have all menu items', async ({ page }) => {
    const menuLinks = page.locator('.menu a');
    await expect(menuLinks).toHaveCount(5);

    const expectedItems = ['Работы', 'Зоны и цены', 'О мастере', 'Обучение', 'Контакты'];
    for (let i = 0; i < expectedItems.length; i++) {
      await expect(menuLinks.nth(i)).toContainText(expectedItems[i]);
    }
  });

  test('should navigate to Portfolio section', async ({ page }) => {
    await page.locator('.menu a:has-text("Работы")').click();
    await expect(page).toHaveURL(/#raboty/);
  });

  test('should navigate to Services section', async ({ page }) => {
    await page.locator('.menu a:has-text("Зоны и цены")').click();
    await expect(page).toHaveURL(/#ceny/);
  });

  test('should navigate to Master section', async ({ page }) => {
    await page.locator('.menu a:has-text("О мастере")').click();
    await expect(page).toHaveURL(/#master/);
  });

  test('should navigate to Training section', async ({ page }) => {
    await page.locator('.menu a:has-text("Обучение")').click();
    await expect(page).toHaveURL(/#obuchenie/);
  });

  test('should navigate to Contacts section', async ({ page }) => {
    await page.locator('.menu a:has-text("Контакты")').click();
    await expect(page).toHaveURL(/#kontakty/);
  });

  test('CTA button in hero should scroll to Portfolio', async ({ page }) => {
    await page.locator('.geroj .knopki .btn.kont').click();
    await expect(page.locator('section.svet#raboty')).toBeInViewport();
  });

  test('CTA button in hero should open Telegram', async ({ page }) => {
    const tgBtn = page.locator('.geroj .knopki .btn:first-child');
    await expect(tgBtn).toHaveAttribute('href', 'https://t.me/katja_lami');
    await expect(tgBtn).toHaveAttribute('target', '_blank');
  });

  test('header "Записаться" button should open Telegram', async ({ page }) => {
    const headerBtn = page.locator('.shapka .btn');
    await expect(headerBtn).toHaveAttribute('href', 'https://t.me/katja_lami');
    await expect(headerBtn).toHaveAttribute('target', '_blank');
  });

  test('footer logo should link to top', async ({ page }) => {
    const footerLogo = page.locator('footer .znak');
    await expect(footerLogo).toHaveAttribute('href', '#');
  });

  test('bottom sticky CTA should open Telegram', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const stickyBtn = page.locator('.niz .btn');
    await expect(stickyBtn).toHaveAttribute('href', 'https://t.me/katja_lami');
  });

  test('WhatsApp buttons should have correct links', async ({ page }) => {
    const waLinks = page.locator('a[href*="wa.me"]');
    const count = await waLinks.count();

    for (let i = 0; i < count; i++) {
      await expect(waLinks.nth(i)).toHaveAttribute('href', /wa\.me\/375298516756/);
      await expect(waLinks.nth(i)).toHaveAttribute('target', '_blank');
      await expect(waLinks.nth(i)).toHaveAttribute('rel', 'noopener');
    }
  });

  test('Telegram buttons should have correct links', async ({ page }) => {
    const tgLinks = page.locator('a[href*="t.me/katja_lami"]');
    const count = await tgLinks.count();

    for (let i = 0; i < count; i++) {
      await expect(tgLinks.nth(i)).toHaveAttribute('href', 'https://t.me/katja_lami');
      await expect(tgLinks.nth(i)).toHaveAttribute('target', '_blank');
      await expect(tgLinks.nth(i)).toHaveAttribute('rel', 'noopener');
    }
  });

  test('Viber links should be correct', async ({ page }) => {
    const viberLinks = page.locator('a[href*="viber://"]');
    await expect(viberLinks).toHaveCount(1);

    await expect(viberLinks.first()).toHaveAttribute('href', 'viber://chat?number=%2B375298516756');
  });

  test('Phone links should be correct', async ({ page }) => {
    const telLinks = page.locator('a[href^="tel:"]');
    await expect(telLinks).toHaveCount(1);

    await expect(telLinks.first()).toHaveAttribute('href', 'tel:+375298516756');
  });

  test('Instagram link should be correct', async ({ page }) => {
    const igLink = page.locator('a[href*="instagram.com"]');
    await expect(igLink).toHaveAttribute('href', 'https://www.instagram.com/ekarerina_bogatko_pm');
    await expect(igLink).toHaveAttribute('target', '_blank');
    await expect(igLink).toHaveAttribute('rel', 'noopener');
  });

  test('Yandex Maps link should be correct', async ({ page }) => {
    const mapsLink = page.locator('a[href*="yandex.ru/maps"]');
    await expect(mapsLink).toHaveAttribute('href', 'https://yandex.ru/maps/org/56931972974/');
    await expect(mapsLink).toHaveAttribute('target', '_blank');
    await expect(mapsLink).toHaveAttribute('rel', 'noopener');
  });

  test('smooth scrolling should work', async ({ page }) => {
    // Skip on mobile/tablet where menu is hidden
    const viewport = page.viewportSize();
    if (viewport && viewport.width < 1024) {
      test.skip();
    }

    await page.evaluate(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    });

    await page.locator('.menu a:has-text("Контакты")').click();
    await expect(page).toHaveURL(/#kontakty/);
  });

  test('menu links should have hover effect', async ({ page }) => {
    // Skip on mobile/tablet where menu is hidden
    const viewport = page.viewportSize();
    if (viewport && viewport.width < 1024) {
      test.skip();
    }

    const menuLink = page.locator('.menu a').first();
    const initialColor = await menuLink.evaluate(el => getComputedStyle(el).color);

    await menuLink.hover();

    const hoverColor = await menuLink.evaluate(el => getComputedStyle(el).color);
    expect(hoverColor).not.toBe(initialColor);
  });

  test('navigation should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const menu = page.locator('.menu');
    await expect(menu).toBeHidden();

    const stickyBtn = page.locator('.niz .btn');
    await expect(stickyBtn).toBeVisible();

    await stickyBtn.click();
  });
});