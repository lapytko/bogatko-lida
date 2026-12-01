import { test, expect } from './fixtures';

test.describe('Images Correctness', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('all images should load without 404', async ({ page }) => {
    const failedImages: string[] = [];

    page.on('response', (response) => {
      if (response.request().resourceType() === 'image' && response.status() >= 400) {
        failedImages.push(`${response.url()} - ${response.status()}`);
      }
    });

    await page.waitForLoadState('networkidle');

    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toBeVisible({ timeout: 5000 });
    }

    expect(failedImages.length).toBe(0);
  });

  test('hero image should have correct attributes', async ({ page }) => {
    const heroImg = page.locator('.geroj-foto img');
    await expect(heroImg).toHaveAttribute('alt', /Екатерина/);
    await expect(heroImg).toHaveAttribute('fetchpriority', 'high');
    await expect(heroImg).toHaveAttribute('width');
    await expect(heroImg).toHaveAttribute('height');
  });

  test('portfolio before/after images should be present', async ({ page }) => {
    const beforeImg = page.locator('.shtorka .do');
    const afterImg = page.locator('.shtorka .posle');

    await expect(beforeImg).toBeVisible();
    await expect(afterImg).toBeVisible();
    await expect(beforeImg).toHaveAttribute('alt', /Было/);
    await expect(afterImg).toHaveAttribute('alt', /Стало/);
  });

  test('service images should have lazy loading', async ({ page }) => {
    const serviceImages = page.locator('.zona img');
    const count = await serviceImages.count();

    for (let i = 0; i < count; i++) {
      await expect(serviceImages.nth(i)).toHaveAttribute('loading', 'lazy');
    }
  });

  test('gallery images should have correct classes', async ({ page }) => {
    const galleryFigures = page.locator('.galereya figure');
    const count = await galleryFigures.count();

    expect(count).toBe(5);

    await expect(galleryFigures.nth(0)).toHaveClass(/v2/);
    await expect(galleryFigures.nth(3)).toHaveClass(/v2/);
    await expect(galleryFigures.nth(4)).toHaveClass(/h2/);
  });

  test('master image should be visible', async ({ page }) => {
    const masterImg = page.locator('#master figure img');
    await expect(masterImg).toBeVisible();
    await expect(masterImg).toHaveAttribute('alt', /Екатерина/);
  });

  test('images should use webp format', async ({ page }) => {
    const images = page.locator('img[src$=".webp"]');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
  });

  test('og:image should be valid', async ({ page }) => {
    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute('content', /.png$/);
  });
});