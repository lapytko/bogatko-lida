import { test, expect } from './fixtures';

test.describe('Price Calculator (Расчёт стоимости)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should show initial price as 0 Br', async ({ page }) => {
    await expect(page.locator('#itog')).toContainText('0 Br');
    await expect(page.locator('#spisok')).toContainText('Консультация и эскиз бесплатно');
  });

  test('should calculate price for single service', async ({ page }) => {
    const browsCheckbox = page.locator('.zona input[data-imya="Брови"]');
    await browsCheckbox.check();

    await expect(page.locator('#itog')).toContainText('от 290 Br');
    await expect(page.locator('#spisok')).toContainText('Брови');
  });

  test('should calculate price for multiple services', async ({ page }) => {
    await page.locator('.zona input[data-imya="Брови"]').check();
    await page.locator('.zona input[data-imya="Губы"]').check();

    await expect(page.locator('#itog')).toContainText('от 580 Br');
    await expect(page.locator('#spisok')).toContainText('Брови + Губы');
  });

  test('should calculate price for all services', async ({ page }) => {
    const checkboxes = page.locator('.zona input');
    const count = await checkboxes.count();

    for (let i = 0; i < count; i++) {
      await checkboxes.nth(i).check();
    }

    await expect(page.locator('#itog')).toContainText('от 1170 Br');
    await expect(page.locator('#spisok')).toContainText('Брови + Губы + Веки + Исправить старый татуаж + Удаление татуажа + Ламинирование ресниц');
  });

  test('should update price when unchecking', async ({ page }) => {
    await page.locator('.zona input[data-imya="Брови"]').check();
    await page.locator('.zona input[data-imya="Губы"]').check();

    await expect(page.locator('#itog')).toContainText('от 580 Br');

    await page.locator('.zona input[data-imya="Брови"]').uncheck();

    await expect(page.locator('#itog')).toContainText('от 290 Br');
    await expect(page.locator('#spisok')).toContainText('Губы');
  });

  test('should update price when unchecking all', async ({ page }) => {
    await page.locator('.zona input[data-imya="Брови"]').check();
    await page.locator('.zona input[data-imya="Губы"]').check();

    await page.locator('.zona input[data-imya="Брови"]').uncheck();
    await page.locator('.zona input[data-imya="Губы"]').uncheck();

    await expect(page.locator('#itog')).toContainText('0 Br');
    await expect(page.locator('#spisok')).toContainText('Консультация и эскиз бесплатно');
  });

  test('service prices should match expected values', async ({ page }) => {
    const expectedPrices: Record<string, number> = {
      'Брови': 290,
      'Губы': 290,
      'Веки': 190,
      'Исправить старый татуаж': 260,
      'Удаление татуажа': 80,
      'Ламинирование ресниц': 60,
    };

    for (const [name, price] of Object.entries(expectedPrices)) {
      const checkbox = page.locator(`.zona input[data-imya="${name}"]`);
      await checkbox.check();
      await expect(page.locator('#itog')).toContainText(`от ${price} Br`);
      await checkbox.uncheck();
    }
  });

  test('checkboxes should have correct data attributes', async ({ page }) => {
    const checkboxes = page.locator('.zona input');
    const count = await checkboxes.count();

    for (let i = 0; i < count; i++) {
      const checkbox = checkboxes.nth(i);
      await expect(checkbox).toHaveAttribute('data-cena');
      await expect(checkbox).toHaveAttribute('data-imya');
    }
  });

  test('checked service card should have gold border', async ({ page }) => {
    const browsCard = page.locator('.zona:has(input[data-imya="Брови"])');
    await expect(browsCard).not.toHaveClass(/gold/);

    await page.locator('.zona input[data-imya="Брови"]').check();
    await expect(browsCard).toHaveCSS('border-color', /rgb\(226, 196, 138\)/);
  });
});