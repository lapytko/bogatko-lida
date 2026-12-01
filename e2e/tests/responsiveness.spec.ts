import { test, expect } from './fixtures';

const viewports = [
  { name: 'Desktop Large', width: 1920, height: 1080 },
  { name: 'Desktop Medium', width: 1440, height: 900 },
  { name: 'Tablet Landscape', width: 1024, height: 768 },
  { name: 'Tablet Portrait', width: 768, height: 1024 },
  { name: 'Mobile Large', width: 414, height: 896 },
  { name: 'Mobile Medium', width: 393, height: 852 },
  { name: 'Mobile Small', width: 375, height: 667 },
];

for (const viewport of viewports) {
  test.describe(`Responsiveness: ${viewport.name} (${viewport.width}x${viewport.height})`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    test.beforeEach(async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
    });

    test('should not have horizontal overflow', async ({ page }) => {
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      expect(bodyWidth).toBeLessThanOrEqual(viewport.width);
    });

    test('hero section should be visible and readable', async ({ page }) => {
      const hero = page.locator('section.geroj');
      await expect(hero).toBeVisible();

      const h1 = hero.locator('h1');
      await expect(h1).toBeVisible();
      const h1Text = await h1.textContent();
      expect(h1Text?.length).toBeGreaterThan(0);
    });

    test('navigation should be accessible', async ({ page }) => {
      if (viewport.width >= 1024) {
        const menu = page.locator('.menu');
        await expect(menu).toBeVisible();
        const menuLinks = menu.locator('a');
        await expect(menuLinks).toHaveCount(5);
      } else {
        const menu = page.locator('.menu');
        await expect(menu).toBeHidden();
      }
    });

    test('header CTA button behavior', async ({ page }) => {
      if (viewport.width >= 768) {
        const headerBtn = page.locator('.shapka .btn');
        await expect(headerBtn).toBeVisible();
      } else {
        const headerBtn = page.locator('.shapka .btn');
        await expect(headerBtn).toBeHidden();

        const stickyBtn = page.locator('.niz .btn');
        await expect(stickyBtn).toBeVisible();
      }
    });

    test('price bar should adapt', async ({ page }) => {
      const polosa = page.locator('.polosa .ob');
      await expect(polosa).toBeVisible();

      if (viewport.width >= 768) {
        const columns = await polosa.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toContain('1fr');
      }
    });

    test('portfolio section should work', async ({ page }) => {
      const portfolio = page.locator('section.svet#raboty');
      await expect(portfolio).toBeVisible();

      const tabs = portfolio.locator('.vkl button');
      await expect(tabs).toHaveCount(5);

      const shtorka = portfolio.locator('#shtorka');
      await expect(shtorka).toBeVisible();

      const ruchka = portfolio.locator('.ruchka');
      await expect(ruchka).toBeVisible();
    });

    test('services grid should adapt', async ({ page }) => {
      const services = page.locator('.zony');
      await expect(services).toBeVisible();

      const zones = services.locator('.zona');
      await expect(zones).toHaveCount(6);

      if (viewport.width >= 1024) {
        const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(3);
      } else if (viewport.width >= 768) {
        const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(2);
      } else {
        const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toBe('1fr');
      }
    });

    test('gallery should adapt', async ({ page }) => {
      const gallery = page.locator('.galereya');
      await expect(gallery).toBeVisible();

      const figures = gallery.locator('figure');
      await expect(figures).toHaveCount(5);
    });

    test('master section should adapt', async ({ page }) => {
      const master = page.locator('section.svet#master .ob.master');
      await expect(master).toBeVisible();

      if (viewport.width >= 768) {
        const columns = await master.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(2);
      } else {
        const columns = await master.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toBe('1fr');
      }
    });

    test('reviews should adapt', async ({ page }) => {
      const reviews = page.locator('.otzyvy');
      await expect(reviews).toBeVisible();

      if (viewport.width >= 768) {
        const columns = await reviews.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(2);
      } else {
        const columns = await reviews.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toBe('1fr');
      }
    });

    test('training cards should adapt', async ({ page }) => {
      const training = page.locator('.kursy');
      await expect(training).toBeVisible();

      if (viewport.width >= 1024) {
        const columns = await training.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(3);
      } else {
        const columns = await training.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toBe('1fr');
      }
    });

    test('contacts section should adapt', async ({ page }) => {
      const contacts = page.locator('.gde');
      await expect(contacts).toBeVisible();

      if (viewport.width >= 768) {
        const columns = await contacts.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns.split(' ').length).toBe(2);
      } else {
        const columns = await contacts.evaluate(el => getComputedStyle(el).gridTemplateColumns);
        expect(columns).toBe('1fr');
      }
    });

    test('FAQ should be readable', async ({ page }) => {
      const faq = page.locator('.voprosy details');
      await expect(faq).toHaveCount(6);

      const summary = faq.first().locator('summary');
      await expect(summary).toBeVisible();

      const fontSize = await summary.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
      expect(fontSize).toBeGreaterThanOrEqual(18);
    });

    test('footer should be visible', async ({ page }) => {
      const footer = page.locator('footer.podval');
      await expect(footer).toBeVisible();

      const copyright = footer.locator('.melko.mut');
      await expect(copyright).toBeVisible();
    });

    test('all images should be visible', async ({ page }) => {
      const images = page.locator('img');
      const count = await images.count();

      for (let i = 0; i < count; i++) {
        const img = images.nth(i);
        if (await img.isVisible()) {
          const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
          expect(naturalWidth).toBeGreaterThan(0);
        }
      }
    });

    test('buttons should be touch-friendly on mobile', async ({ page }) => {
      if (viewport.width < 768) {
        const buttons = page.locator('button, .btn, a[role="button"]');
        const count = await buttons.count();

        for (let i = 0; i < count; i++) {
          const btn = buttons.nth(i);
          const box = await btn.boundingBox();
          if (box) {
            expect(box.height).toBeGreaterThanOrEqual(44);
            expect(box.width).toBeGreaterThanOrEqual(44);
          }
        }
      }
    });
  });
}

test.describe('Cross-viewport consistency', () => {
  test('portfolio slider should work on all viewports', async ({ page }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      const shtorka = page.locator('#shtorka');
      const ruchka = page.locator('.ruchka');

      await ruchka.focus();
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');

      const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
      const xPercent = parseFloat(xValue);
      expect(xPercent).toBeGreaterThan(50);
    }
  });

  test('calculator should work on all viewports', async ({ page }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await page.waitForLoadState('networkidle');

      await page.locator('.zona input[data-imya="Брови"]').check();
      await expect(page.locator('#itog')).toContainText('от 290 Br');

      await page.locator('.zona input[data-imya="Губы"]').check();
      await expect(page.locator('#itog')).toContainText('от 580 Br');
    }
  });
});