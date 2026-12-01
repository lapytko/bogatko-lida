# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: whatsapp.spec.ts >> WhatsApp Link Formation >> should have proper URL encoding
- Location: tests\whatsapp.spec.ts:44:3

# Error details

```
Error: locator.check: Page crashed
Call log:
  - waiting for locator('.zona input[data-imya="Исправить старый татуаж"]')

```

# Test source

```ts
  1  | import { test, expect } from './fixtures';
  2  | 
  3  | test.describe('WhatsApp Link Formation', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     await page.goto('/');
  6  |     await page.waitForLoadState('networkidle');
  7  |   });
  8  | 
  9  |   test('should have correct base WhatsApp URL', async ({ page }) => {
  10 |     const waLink = page.locator('#wa');
  11 |     await expect(waLink).toHaveAttribute('href', /^https:\/\/wa\.me\/375298516756/);
  12 |   });
  13 | 
  14 |   test('should update WhatsApp link when services selected', async ({ page }) => {
  15 |     const waLink = page.locator('#wa');
  16 | 
  17 |     await page.locator('.zona input[data-imya="Брови"]').check();
  18 |     await page.locator('.zona input[data-imya="Губы"]').check();
  19 | 
  20 |     const href = await waLink.getAttribute('href');
  21 |     expect(href).toContain('wa.me/375298516756');
  22 |     expect(href).toContain('text=');
  23 | 
  24 |     const decodedText = decodeURIComponent(href!.split('text=')[1]);
  25 |     expect(decodedText).toContain('Здравствуйте, Екатерина!');
  26 |     expect(decodedText).toContain('бесплатную консультацию');
  27 |     expect(decodedText).toContain('брови, губы');
  28 |     expect(decodedText).toContain('Когда есть свободное время?');
  29 |   });
  30 | 
  31 |   test('should include only selected services in WhatsApp text', async ({ page }) => {
  32 |     const waLink = page.locator('#wa');
  33 | 
  34 |     await page.locator('.zona input[data-imya="Веки"]').check();
  35 | 
  36 |     const href = await waLink.getAttribute('href');
  37 |     const decodedText = decodeURIComponent(href!.split('text=')[1]);
  38 | 
  39 |     expect(decodedText).toContain('веки');
  40 |     expect(decodedText).not.toContain('брови');
  41 |     expect(decodedText).not.toContain('губы');
  42 |   });
  43 | 
  44 |   test('should have proper URL encoding', async ({ page }) => {
  45 |     const waLink = page.locator('#wa');
  46 | 
> 47 |     await page.locator('.zona input[data-imya="Исправить старый татуаж"]').check();
     |                                                                            ^ Error: locator.check: Page crashed
  48 | 
  49 |     const href = await waLink.getAttribute('href');
  50 |     expect(href).not.toContain(' ');
  51 |     expect(href).toContain('%');
  52 |   });
  53 | 
  54 |   test('WhatsApp link should open in new tab', async ({ page }) => {
  55 |     const waLink = page.locator('#wa');
  56 |     await expect(waLink).toHaveAttribute('target', '_blank');
  57 |     await expect(waLink).toHaveAttribute('rel', 'noopener');
  58 |   });
  59 | 
  60 |   test('should work with no services selected', async ({ page }) => {
  61 |     const waLink = page.locator('#wa');
  62 | 
  63 |     const href = await waLink.getAttribute('href');
  64 |     const decodedText = decodeURIComponent(href!.split('text=')[1]);
  65 | 
  66 |     expect(decodedText).toContain('Здравствуйте, Екатерина!');
  67 |     expect(decodedText).toContain('бесплатную консультацию');
  68 |     expect(decodedText).toContain('Когда есть свободное время?');
  69 |     expect(decodedText).not.toContain(':'); // No services listed
  70 |   });
  71 | 
  72 |   test('should include correct phone number in WhatsApp URL', async ({ page }) => {
  73 |     const waLink = page.locator('#wa');
  74 |     const href = await waLink.getAttribute('href');
  75 |     expect(href).toContain('375298516756');
  76 |   });
  77 | });
```