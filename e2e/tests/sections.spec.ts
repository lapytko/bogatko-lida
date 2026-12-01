import { test, expect } from './fixtures';

test.describe('All Sections Rendering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should render Hero section', async ({ page }) => {
    const hero = page.locator('section.geroj');
    await expect(hero).toBeVisible();

    await expect(hero.locator('h1')).toContainText(/Брови.*губы.*стрелки/);
    await expect(hero.locator('.lead')).toContainText(/Екатерина|мастер-инструктор/);
    await expect(hero.locator('.geroj-foto img')).toBeVisible();
    await expect(hero.locator('.knopki .btn')).toHaveCount(2);
  });

  test('should render Price Bar section', async ({ page }) => {
    const polosa = page.locator('.polosa');
    await expect(polosa).toBeVisible();

    const items = polosa.locator('.ob > div');
    await expect(items).toHaveCount(4);
    await expect(items.nth(0)).toContainText(/290.*брови|губы/);
    await expect(items.nth(1)).toContainText(/190.*межресничка/);
    await expect(items.nth(2)).toContainText(/260.*перекрытие/);
    await expect(items.nth(3)).toContainText(/0.*консультация/);
  });

  test('should render Portfolio (Before/After) section', async ({ page }) => {
    const portfolio = page.locator('section.svet#raboty');
    await expect(portfolio).toBeVisible();

    await expect(portfolio.locator('h2')).toContainText(/Потяните шторку/);
    await expect(portfolio.locator('.vkl button')).toHaveCount(5);
    await expect(portfolio.locator('#shtorka')).toBeVisible();
    await expect(portfolio.locator('.shtorka .do')).toBeVisible();
    await expect(portfolio.locator('.shtorka .posle')).toBeVisible();
    await expect(portfolio.locator('.shtorka .ruchka')).toBeVisible();
    await expect(portfolio.locator('#ba-podp')).toBeVisible();
  });

  test('should render Services (Zones & Prices) section', async ({ page }) => {
    const services = page.locator('section#ceny');
    await expect(services).toBeVisible();

    await expect(services.locator('h2')).toContainText(/Отметьте, что хотите/);
    await expect(services.locator('.zony .zona')).toHaveCount(6);

    const serviceNames = ['Брови', 'Губы', 'Веки', 'Исправить старый татуаж', 'Удаление татуажа', 'Ламинирование ресниц'];
    for (const name of serviceNames) {
      await expect(services.locator(`.zona:has-text("${name}")`)).toBeVisible();
    }
  });

  test('should render Gallery section', async ({ page }) => {
    const gallery = page.locator('.galereya');
    await expect(gallery).toBeVisible();
    await expect(gallery.locator('figure')).toHaveCount(5);
  });

  test('should render Master section', async ({ page }) => {
    const master = page.locator('section.svet#master');
    await expect(master).toBeVisible();

    await expect(master.locator('h2')).toContainText(/Екатерина.*мастер-инструктор/);
    await expect(master.locator('figure img')).toBeVisible();
    await expect(master.locator('.citata')).toContainText(/Катерина прислушивается/);
    await expect(master.locator('ul li')).toHaveCount(6);
  });

  test('should render Reviews section', async ({ page }) => {
    const reviews = page.locator('section#otzyvy');
    await expect(reviews).toBeVisible();

    await expect(reviews.locator('h2')).toContainText(/Что пишут.*клиентки/);
    await expect(reviews.locator('.reiting b')).toContainText(/4,?7/);
    await expect(reviews.locator('.otzyv')).toHaveCount(4);
  });

  test('should render Training section', async ({ page }) => {
    const training = page.locator('section.svet#obuchenie');
    await expect(training).toBeVisible();

    await expect(training.locator('h2')).toContainText(/Хотите сами стать мастером/);
    await expect(training.locator('.kursy .kurs')).toHaveCount(3);
    await expect(training.locator('.kursy-niz b')).toContainText(/Курсы от 450/);
  });

  test('should render Contacts section', async ({ page }) => {
    const contacts = page.locator('section#kontakty');
    await contacts.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await expect(contacts).toBeVisible({ timeout: 15000 });

    await expect(contacts.locator('h2')).toContainText(/Лида.*7.?Ноября/);
    await expect(contacts.locator('.svyaz a')).toHaveCount(5);
    await expect(contacts.locator('a[href*="t.me"]')).toBeVisible();
    await expect(contacts.locator('a[href*="wa.me"]')).toBeVisible();
    await expect(contacts.locator('a[href*="viber"]')).toBeVisible();
    await expect(contacts.locator('a[href^="tel:"]')).toBeVisible();
    await expect(contacts.locator('a[href*="instagram"]')).toBeVisible();
  });

  test('should render FAQ section', async ({ page }) => {
    const faq = page.locator('section.svet#voprosy');
    await faq.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await expect(faq).toBeVisible({ timeout: 15000 });

    await expect(faq.locator('h2')).toContainText(/Коротко о.?главном/);
    await expect(faq.locator('.voprosy details')).toHaveCount(6);
  });

  test('should render Footer section', async ({ page }) => {
    const footer = page.locator('footer.podval');
    await expect(footer).toBeVisible();

    await expect(footer.locator('.znak b')).toContainText(/EKATERINA BOGATKO/);
    await expect(footer.locator('.melko.mut')).toContainText(/Черновик сайта/);
  });

  test('should render sticky CTA button on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const stickyBtn = page.locator('.niz .btn');
    await expect(stickyBtn).toBeVisible();
    await expect(stickyBtn).toContainText(/Записаться на консультацию/);
  });
});