import { test, expect } from './fixtures';

test.describe('Portfolio Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have 5 portfolio tabs', async ({ page }) => {
    const tabs = page.locator('.vkl button');
    await expect(tabs).toHaveCount(5);

    const expectedCategories = ['Губы', 'Стрелки', 'Старая стрелка', 'Серые брови', 'Брови'];
    for (let i = 0; i < expectedCategories.length; i++) {
      await expect(tabs.nth(i)).toContainText(expectedCategories[i]);
    }
  });

  test('first tab should be active by default', async ({ page }) => {
    const firstTab = page.locator('.vkl button').first();
    await expect(firstTab).toHaveAttribute('aria-selected', 'true');
  });

  test('should switch between portfolio works', async ({ page }) => {
    const tabs = page.locator('.vkl button');
    const beforeImg = page.locator('.shtorka .do');
    const afterImg = page.locator('.shtorka .posle');
    const caption = page.locator('#ba-podp');

    for (let i = 0; i < 5; i++) {
      await tabs.nth(i).click();
      await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true');

      await expect(beforeImg).toBeVisible();
      await expect(afterImg).toBeVisible();
      await expect(caption).not.toBeEmpty();

      if (i < 4) {
        await expect(tabs.nth(i + 1)).toHaveAttribute('aria-selected', 'false');
      }
    }
  });

  test('before/after slider should work with mouse', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const ruchka = page.locator('.shtorka .ruchka');
    const rez = page.locator('.shtorka .rez');

    const box = await shtorka.boundingBox();
    if (!box) throw new Error('Shtorka not found');

    const centerX = box.x + box.width / 2;
    const centerY = box.y + box.height / 2;

    await page.mouse.move(centerX, centerY);
    await page.mouse.down();
    await page.mouse.move(centerX - 200, centerY);
    await page.mouse.up();

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);
    expect(xPercent).toBeLessThan(50);
    expect(xPercent).toBeGreaterThanOrEqual(4);

    await page.mouse.move(centerX, centerY);
    await page.mouse.down();
    await page.mouse.move(centerX + 200, centerY);
    await page.mouse.up();

    const xValue2 = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent2 = parseFloat(xValue2);
    expect(xPercent2).toBeGreaterThan(50);
    expect(xPercent2).toBeLessThanOrEqual(96);
  });

  test('before/after slider should work with keyboard', async ({ page }) => {
    const ruchka = page.locator('.shtorka .ruchka');
    const shtorka = page.locator('#shtorka');

    await ruchka.focus();

    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');

    let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    let xPercent = parseFloat(xValue);
    expect(xPercent).toBeLessThan(50);

    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');

    xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    xPercent = parseFloat(xValue);
    expect(xPercent).toBeGreaterThan(50);
  });

  test('slider should respect boundaries (4% - 96%)', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const ruchka = page.locator('.shtorka .ruchka');

    await ruchka.focus();

    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('ArrowLeft');
    }

    let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    let xPercent = parseFloat(xValue);
    expect(xPercent).toBeGreaterThanOrEqual(4);

    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('ArrowRight');
    }

    xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    xPercent = parseFloat(xValue);
    expect(xPercent).toBeLessThanOrEqual(96);
  });

  test('should reset slider position when switching tabs', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const tabs = page.locator('.vkl button');

    await tabs.first().click();
    const ruchka = page.locator('.shtorka .ruchka');
    await ruchka.focus();

    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('ArrowRight');
    }

    let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    let xPercent = parseFloat(xValue);
    expect(xPercent).toBeGreaterThan(50);

    await tabs.nth(1).click();

    xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    xPercent = parseFloat(xValue);
    expect(xPercent).toBe(50);
  });

  test('before/after images should change when switching tabs', async ({ page }) => {
    const tabs = page.locator('.vkl button');
    const beforeImg = page.locator('.shtorka .do');
    const afterImg = page.locator('.shtorka .posle');

    const initialBeforeSrc = await beforeImg.getAttribute('src');
    const initialAfterSrc = await afterImg.getAttribute('src');

    await tabs.nth(1).click();

    const newBeforeSrc = await beforeImg.getAttribute('src');
    const newAfterSrc = await afterImg.getAttribute('src');

    expect(newBeforeSrc).not.toBe(initialBeforeSrc);
    expect(newAfterSrc).not.toBe(initialAfterSrc);
  });

  test('caption should update when switching tabs', async ({ page }) => {
    const tabs = page.locator('.vkl button');
    const caption = page.locator('#ba-podp');

    const initialCaption = await caption.textContent();

    await tabs.nth(2).click();

    const newCaption = await caption.textContent();
    expect(newCaption).not.toBe(initialCaption);
    expect(newCaption?.length).toBeGreaterThan(0);
  });

  test('tab buttons should have proper ARIA attributes', async ({ page }) => {
    const tabs = page.locator('.vkl button');

    for (let i = 0; i < 5; i++) {
      const tab = tabs.nth(i);
      await expect(tab).toHaveAttribute('role', 'tab');
      await expect(tab).toHaveAttribute('data-i', String(i));
    }
  });

  test('slider handle should have proper ARIA attributes', async ({ page }) => {
    const ruchka = page.locator('.shtorka .ruchka');

    await expect(ruchka).toHaveAttribute('role', 'slider');
    await expect(ruchka).toHaveAttribute('aria-valuemin', '0');
    await expect(ruchka).toHaveAttribute('aria-valuemax', '100');
    await expect(ruchka).toHaveAttribute('aria-valuenow', '50');
  });

  test('labels "Было" and "Стало" should be visible', async ({ page }) => {
    await expect(page.locator('.shtorka .metka.m1')).toContainText('Было');
    await expect(page.locator('.shtorka .metka.m2')).toContainText('Стало');
  });
});