import { test, expect } from './fixtures';

const viewports = [
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-393', width: 393, height: 852 },
  { name: 'mobile-375', width: 375, height: 667 },
];

for (const viewport of viewports) {
  test.describe(`Visual Regression: ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test('full page screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      await page.waitForTimeout(1000);

      await visualHelper.takeScreenshot(`${viewport.name}-fullpage`, { fullPage: true });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-fullpage`, 0.15);

      if (!result.passed && !result.isNew) {
        console.log(`Visual diff for ${viewport.name}: ${result.diffPixels} pixels (${(result.diffRatio * 100).toFixed(2)}%)`);
        console.log(`Diff image: ${result.diffPath}`);
      }

      expect(result.passed).toBe(true);
    });

    test('hero section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const hero = page.locator('section.geroj');
      await hero.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-hero`, {
        clip: await hero.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-hero`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('portfolio section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const portfolio = page.locator('section.svet#raboty');
      await portfolio.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-portfolio`, {
        clip: await portfolio.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-portfolio`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('services section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const services = page.locator('section#ceny');
      await services.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-services`, {
        clip: await services.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-services`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('gallery section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const gallery = page.locator('.galereya');
      await gallery.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-gallery`, {
        clip: await gallery.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-gallery`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('master section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const master = page.locator('section.svet#master');
      await master.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-master`, {
        clip: await master.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-master`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('reviews section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const reviews = page.locator('section#otzyvy');
      await reviews.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-reviews`, {
        clip: await reviews.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-reviews`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('training section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const training = page.locator('section.svet#obuchenie');
      await training.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-training`, {
        clip: await training.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-training`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('contacts section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const contacts = page.locator('section#kontakty');
      await contacts.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-contacts`, {
        clip: await contacts.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-contacts`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('FAQ section screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const faq = page.locator('section.svet#voprosy');
      await faq.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-faq`, {
        clip: await faq.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-faq`, 0.1);

      expect(result.passed).toBe(true);
    });

    test('footer screenshot', async ({ page, visualHelper }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const footer = page.locator('footer.podval');
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-footer`, {
        clip: await footer.boundingBox() || undefined,
      });
      const result = await visualHelper.compareWithBaseline(`${viewport.name}-footer`, 0.1);

      expect(result.passed).toBe(true);
    });
  });
}

test.describe('Cross-viewport visual comparison', () => {
  test('portfolio slider states', async ({ page, visualHelper }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const tabs = page.locator('.vkl button');

      for (let i = 0; i < 5; i++) {
        await tabs.nth(i).click();
        await page.waitForTimeout(300);

        const shtorka = page.locator('#shtorka');
        await visualHelper.takeScreenshot(`${viewport.name}-portfolio-tab-${i}`, {
          clip: await shtorka.boundingBox() || undefined,
        });

        const result = await visualHelper.compareWithBaseline(`${viewport.name}-portfolio-tab-${i}`, 0.1);
        expect(result.passed).toBe(true);
      }
    }
  });

  test('calculator states', async ({ page, visualHelper }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const calculator = page.locator('.zapros');
      await calculator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-calculator-empty`, {
        clip: await calculator.boundingBox() || undefined,
      });

      let result = await visualHelper.compareWithBaseline(`${viewport.name}-calculator-empty`, 0.1);
      expect(result.passed).toBe(true);

      await page.locator('.zona input[data-imya="Брови"]').check();
      await page.locator('.zona input[data-imya="Губы"]').check();
      await page.waitForTimeout(300);

      await visualHelper.takeScreenshot(`${viewport.name}-calculator-filled`, {
        clip: await calculator.boundingBox() || undefined,
      });

      result = await visualHelper.compareWithBaseline(`${viewport.name}-calculator-filled`, 0.1);
      expect(result.passed).toBe(true);
    }
  });

  test('FAQ open/closed states', async ({ page, visualHelper }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const faqSection = page.locator('section.svet#voprosy');
      await faqSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      await visualHelper.takeScreenshot(`${viewport.name}-faq-closed`, {
        clip: await faqSection.boundingBox() || undefined,
      });

      let result = await visualHelper.compareWithBaseline(`${viewport.name}-faq-closed`, 0.1);
      expect(result.passed).toBe(true);

      const faqs = page.locator('.voprosy details');
      await faqs.nth(0).locator('summary').click();
      await faqs.nth(2).locator('summary').click();
      await page.waitForTimeout(300);

      await visualHelper.takeScreenshot(`${viewport.name}-faq-open`, {
        clip: await faqSection.boundingBox() || undefined,
      });

      result = await visualHelper.compareWithBaseline(`${viewport.name}-faq-open`, 0.1);
      expect(result.passed).toBe(true);
    }
  });
});