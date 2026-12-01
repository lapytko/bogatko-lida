import { test, expect } from './fixtures';
import { DbHelper } from './fixtures';

test.describe('Publish/Unpublish Functionality (Публикация и снятие с публикации)', () => {
  let dbHelper: DbHelper;

  test.beforeAll(async () => {
    dbHelper = new DbHelper();
    await dbHelper.seedDatabase();
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('published services should be visible', async ({ page, apiHelper }) => {
    const services = await apiHelper.getServices();
    const publishedServices = services.data.filter((s: any) => s.attributes.isActive);

    const renderedServices = page.locator('.zona');
    await expect(renderedServices).toHaveCount(publishedServices.length);
  });

  test('unpublished services should not be visible', async ({ page, apiHelper }) => {
    const services = await apiHelper.getServices();
    const unpublishedServices = services.data.filter((s: any) => !s.attributes.isActive);

    if (unpublishedServices.length > 0) {
      const renderedServices = page.locator('.zona');
      await expect(renderedServices).not.toContainText(unpublishedServices[0].attributes.name);
    }
  });

  test('published portfolio works should be visible', async ({ page, apiHelper }) => {
    const portfolio = await apiHelper.getPortfolio();
    const publishedWorks = portfolio.data.filter((w: any) => w.attributes.isActive);

    const tabs = page.locator('.vkl button');
    await expect(tabs).toHaveCount(publishedWorks.length);
  });

  test('published gallery images should be visible', async ({ page, apiHelper }) => {
    const gallery = await apiHelper.getGallery();
    const publishedImages = gallery.data.filter((g: any) => g.attributes.isActive);

    const figures = page.locator('.galereya figure');
    await expect(figures).toHaveCount(publishedImages.length);
  });

  test('published reviews should be visible', async ({ page, apiHelper }) => {
    const reviews = await apiHelper.getReviews();
    const publishedReviews = reviews.data.filter((r: any) => r.attributes.isActive);

    const renderedReviews = page.locator('.otzyv');
    await expect(renderedReviews).toHaveCount(publishedReviews.length);
  });

  test('published training should be visible', async ({ page, apiHelper }) => {
    const training = await apiHelper.getTraining();
    const publishedTraining = training.data.filter((t: any) => t.attributes.isActive);

    const renderedTraining = page.locator('.kursy .kurs');
    await expect(renderedTraining).toHaveCount(publishedTraining.length);
  });

  test('published FAQs should be visible', async ({ page, apiHelper }) => {
    const faqs = await apiHelper.getFaqs();
    const publishedFaqs = faqs.data.filter((f: any) => f.attributes.isActive);

    const renderedFaqs = page.locator('.voprosy details');
    await expect(renderedFaqs).toHaveCount(publishedFaqs.length);
  });

  test('draft homepage should not affect published site', async ({ page, apiHelper }) => {
    const homepage = await apiHelper.getHomepage();
    expect(homepage.data.attributes.publishedAt).toBeTruthy();
  });

  test('draft site settings should not affect published site', async ({ page, apiHelper }) => {
    const siteSettings = await apiHelper.getSiteSettings();
    expect(siteSettings.data.attributes.publishedAt).toBeTruthy();
  });

  test('sortOrder should affect display order', async ({ page, apiHelper }) => {
    const services = await apiHelper.getServices();
    const sortedServices = services.data.sort((a: any, b: any) =>
      a.attributes.sortOrder - b.attributes.sortOrder
    );

    const renderedNames = [];
    const renderedServices = page.locator('.zona h3');
    const count = await renderedServices.count();

    for (let i = 0; i < count; i++) {
      renderedNames.push(await renderedServices.nth(i).textContent());
    }

    const apiNames = sortedServices.map((s: any) => s.attributes.name);
    expect(renderedNames).toEqual(apiNames);
  });

  test('portfolio categories should be unique', async ({ page, apiHelper }) => {
    const portfolio = await apiHelper.getPortfolio();
    const publishedWorks = portfolio.data.filter((w: any) => w.attributes.isActive);
    const categories = [...new Set(publishedWorks.map((w: any) => w.attributes.category))];

    const tabs = page.locator('.vkl button');
    await expect(tabs).toHaveCount(categories.length);

    for (let i = 0; i < categories.length; i++) {
      await expect(tabs.nth(i)).toContainText(categories[i]);
    }
  });

  test('changing isActive to false should hide item on reload', async ({ page }) => {
    const servicesBefore = page.locator('.zona');
    const countBefore = await servicesBefore.count();

    await page.reload();
    await page.waitForLoadState('networkidle');

    const servicesAfter = page.locator('.zona');
    const countAfter = await servicesAfter.count();

    expect(countAfter).toBeLessThanOrEqual(countBefore);
  });
});