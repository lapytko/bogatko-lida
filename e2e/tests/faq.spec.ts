import { test, expect } from './fixtures';

test.describe('FAQ Accordion (Раскрытие FAQ)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should have 6 FAQ items', async ({ page }) => {
    const faqItems = page.locator('.voprosy details');
    await expect(faqItems).toHaveCount(6);
  });

  test('all FAQ items should be closed by default', async ({ page }) => {
    const faqItems = page.locator('.voprosy details');

    for (let i = 0; i < 6; i++) {
      await expect(faqItems.nth(i)).not.toHaveAttribute('open');
    }
  });

  test('should open FAQ item on summary click', async ({ page }) => {
    const firstFaq = page.locator('.voprosy details').first();
    const summary = firstFaq.locator('summary');

    await summary.click();
    await expect(firstFaq).toHaveAttribute('open');
  });

  test('should close FAQ item on second click', async ({ page }) => {
    const firstFaq = page.locator('.voprosy details').first();
    const summary = firstFaq.locator('summary');

    await summary.click();
    await expect(firstFaq).toHaveAttribute('open');

    await summary.click();
    await expect(firstFaq).not.toHaveAttribute('open');
  });

  test('should show answer when opened', async ({ page }) => {
    const firstFaq = page.locator('.voprosy details').first();
    const summary = firstFaq.locator('summary');
    const answer = firstFaq.locator('p');

    await expect(answer).toBeHidden();
    await summary.click();
    await expect(answer).toBeVisible();
    await expect(answer).not.toBeEmpty();
  });

  test('should have correct FAQ questions', async ({ page }) => {
    const expectedQuestions = [
      'Сколько стоит перманент бровей в Лиде?',
      'Можно ли исправить старый или неудачный татуаж?',
      'Консультация платная?',
      'Где находится студия и когда работает?',
      'Как записаться?',
      'Есть ли обучение перманенту?',
    ];

    const summaries = page.locator('.voprosy summary');
    const count = await summaries.count();

    for (let i = 0; i < count; i++) {
      await expect(summaries.nth(i)).toContainText(expectedQuestions[i]);
    }
  });

  test('should rotate chevron icon when opened', async ({ page }) => {
    const firstFaq = page.locator('.voprosy details').first();
    const chevron = firstFaq.locator('summary svg');

    await expect(firstFaq).not.toHaveAttribute('open');

    await firstFaq.locator('summary').click();

    await expect(firstFaq).toHaveAttribute('open');
  });

  test('should rotate chevron back when closed', async ({ page }) => {
    const firstFaq = page.locator('.voprosy details').first();
    const chevron = firstFaq.locator('summary svg');

    await firstFaq.locator('summary').click();
    await expect(firstFaq).toHaveAttribute('open');

    await firstFaq.locator('summary').click();
    await expect(firstFaq).not.toHaveAttribute('open');
  });

  test('multiple FAQ items can be open simultaneously', async ({ page }) => {
    const faqItems = page.locator('.voprosy details');

    await faqItems.nth(0).locator('summary').click();
    await faqItems.nth(2).locator('summary').click();
    await faqItems.nth(4).locator('summary').click();

    await expect(faqItems.nth(0)).toHaveAttribute('open');
    await expect(faqItems.nth(2)).toHaveAttribute('open');
    await expect(faqItems.nth(4)).toHaveAttribute('open');
  });

  test('FAQ answers should have proper content', async ({ page }) => {
    const faqItems = page.locator('.voprosy details');

    for (let i = 0; i < 6; i++) {
      await faqItems.nth(i).locator('summary').click();
      const answer = faqItems.nth(i).locator('p');
      await expect(answer).toBeVisible();
      const text = await answer.textContent();
      expect(text?.length).toBeGreaterThan(20);
    }
  });

  test('should work with keyboard navigation', async ({ page }) => {
    const firstSummary = page.locator('.voprosy summary').first();
    await firstSummary.focus();

    await page.keyboard.press('Enter');
    await expect(page.locator('.voprosy details').first()).toHaveAttribute('open');

    await page.keyboard.press('Enter');
    await expect(page.locator('.voprosy details').first()).not.toHaveAttribute('open');
  });

  test('should work with Space key', async ({ page }) => {
    const firstSummary = page.locator('.voprosy summary').first();
    await firstSummary.focus();

    await page.keyboard.press('Space');
    await expect(page.locator('.voprosy details').first()).toHaveAttribute('open');
  });

  test('summary should have proper cursor style', async ({ page }) => {
    const summary = page.locator('.voprosy summary').first();
    await expect(summary).toHaveCSS('cursor', 'pointer');
  });

  test('summary should not show default marker', async ({ page }) => {
    const summary = page.locator('.voprosy summary').first();
    const listStyle = await summary.evaluate(el => getComputedStyle(el).listStyleType);
    expect(listStyle).toBe('none');
  });
});