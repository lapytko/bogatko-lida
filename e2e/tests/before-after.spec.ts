import { test, expect } from './fixtures';

test.describe('Before/After Separator (Разделитель До/После)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have clip-path based separator', async ({ page }) => {
    const posleImg = page.locator('.shtorka .posle');
    const style = await posleImg.getAttribute('style');
    expect(style).toContain('clip-path');
  });

  test('separator line should be visible', async ({ page }) => {
    const rez = page.locator('.shtorka .rez');
    await expect(rez).toBeVisible();
  });

  test('separator should move with slider handle', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const ruchka = page.locator('.shtorka .ruchka');
    const rez = page.locator('.shtorka .rez');

    await ruchka.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);

    const ruchkaLeft = await ruchka.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
    const rezLeft = await rez.evaluate(el => getComputedStyle(el).getPropertyValue('left'));

    expect(ruchkaLeft).toBe(`${xPercent}%`);
    expect(rezLeft).toBe(`${xPercent}%`);
  });

  test('before image should be fully visible at 4%', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const ruchka = page.locator('.shtorka .ruchka');

    await ruchka.focus();
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('ArrowLeft');
    }

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);
    expect(xPercent).toBe(4);

    const posleClipPath = await page.locator('.shtorka .posle').evaluate(el => getComputedStyle(el).clipPath);
    expect(posleClipPath).toContain('inset(0 0 0 4%)');
  });

  test('after image should be fully visible at 96%', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const ruchka = page.locator('.shtorka .ruchka');

    await ruchka.focus();
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('ArrowRight');
    }

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);
    expect(xPercent).toBe(96);

    const posleClipPath = await page.locator('.shtorka .posle').evaluate(el => getComputedStyle(el).clipPath);
    expect(posleClipPath).toContain('inset(0 0 0 96%)');
  });

  test('should work with pointer/touch events', async ({ page }) => {
    const shtorka = page.locator('#shtorka');
    const box = await shtorka.boundingBox();
    if (!box) throw new Error('Shtorka not found');

    const startX = box.x + box.width * 0.5;
    const startY = box.y + box.height * 0.5;
    const endX = box.x + box.width * 0.8;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(endX, startY);
    await page.mouse.up();

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);
    expect(xPercent).toBeGreaterThan(50);
    expect(xPercent).toBeLessThanOrEqual(96);
  });

  test('should work on mobile viewport with touch', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const shtorka = page.locator('#shtorka');
    const box = await shtorka.boundingBox();
    if (!box) throw new Error('Shtorka not found');

    await page.touchscreen.tap(box.x + box.width * 0.5, box.y + box.height * 0.5);

    const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
    const xPercent = parseFloat(xValue);
    expect(xPercent).toBeGreaterThanOrEqual(4);
    expect(xPercent).toBeLessThanOrEqual(96);
  });

  test('slider handle should be centered on separator line', async ({ page }) => {
    const ruchka = page.locator('.shtorka .ruchka');
    const rez = page.locator('.shtorka .rez');

    const ruchkaLeft = await ruchka.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
    const rezLeft = await rez.evaluate(el => getComputedStyle(el).getPropertyValue('left'));

    expect(ruchkaLeft).toBe(rezLeft);
  });

  test('separator should have correct dimensions', async ({ page }) => {
    const rez = page.locator('.shtorka .rez');

    const width = await rez.evaluate(el => getComputedStyle(el).width);
    const height = await rez.evaluate(el => getComputedStyle(el).height);
    const background = await rez.evaluate(el => getComputedStyle(el).backgroundColor);

    expect(width).toBe('2px');
    expect(height).toBe('100%');
    expect(background).toBe('rgb(245, 239, 229)');
  });

  test('clip-path should use CSS variable --x', async ({ page }) => {
    const posleImg = page.locator('.shtorka .posle');
    const clipPath = await posleImg.evaluate(el => getComputedStyle(el).clipPath);

    expect(clipPath).toContain('inset(0 0 0');
    expect(clipPath).toContain('%');
  });
});