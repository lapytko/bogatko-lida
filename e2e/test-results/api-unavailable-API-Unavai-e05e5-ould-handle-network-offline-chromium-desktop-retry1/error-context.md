# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-unavailable.spec.ts >> API Unavailable Handling (Недоступность API) >> should handle network offline
- Location: tests\api-unavailable.spec.ts:80:3

# Error details

```
TypeError: page.setOffline is not a function
```

# Test source

```ts
  1   | import { test, expect } from './fixtures';
  2   | 
  3   | test.describe('API Unavailable Handling (Недоступность API)', () => {
  4   |   test('should handle Strapi being completely down', async ({ page }) => {
  5   |     await page.route('http://localhost:1337/api/**', route => {
  6   |       route.abort('connectionrefused');
  7   |     });
  8   | 
  9   |     await page.goto('/');
  10  |     await page.waitForLoadState('networkidle');
  11  | 
  12  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  13  |     await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });
  14  | 
  15  |     const heroTitle = page.locator('.geroj h1');
  16  |     await expect(heroTitle).toContainText('Брови, губы и&nbsp;стрелки');
  17  | 
  18  |     const services = page.locator('.zona');
  19  |     await expect(services).toHaveCount(6);
  20  |   });
  21  | 
  22  |   test('should handle API timeout', async ({ page }) => {
  23  |     await page.route('http://localhost:1337/api/**', async route => {
  24  |       await new Promise(resolve => setTimeout(resolve, 10000));
  25  |       route.abort('timedout');
  26  |     });
  27  | 
  28  |     await page.goto('/');
  29  |     await page.waitForLoadState('networkidle', { timeout: 15000 });
  30  | 
  31  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  32  |     await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 15000 });
  33  |   });
  34  | 
  35  |   test('should handle 500 errors from API', async ({ page }) => {
  36  |     await page.route('http://localhost:1337/api/**', route => {
  37  |       route.fulfill({
  38  |         status: 500,
  39  |         contentType: 'application/json',
  40  |         body: JSON.stringify({ error: 'Internal Server Error' }),
  41  |       });
  42  |     });
  43  | 
  44  |     await page.goto('/');
  45  |     await page.waitForLoadState('networkidle');
  46  | 
  47  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  48  |     await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });
  49  |   });
  50  | 
  51  |   test('should handle 404 errors from API', async ({ page }) => {
  52  |     await page.route('http://localhost:1337/api/**', route => {
  53  |       route.fulfill({
  54  |         status: 404,
  55  |         contentType: 'application/json',
  56  |         body: JSON.stringify({ error: 'Not Found' }),
  57  |       });
  58  |     });
  59  | 
  60  |     await page.goto('/');
  61  |     await page.waitForLoadState('networkidle');
  62  | 
  63  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  64  |   });
  65  | 
  66  |   test('should handle partial API failures', async ({ page }) => {
  67  |     await page.route('http://localhost:1337/api/services', route => {
  68  |       route.abort('connectionrefused');
  69  |     });
  70  | 
  71  |     await page.goto('/');
  72  |     await page.waitForLoadState('networkidle');
  73  | 
  74  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  75  | 
  76  |     const services = page.locator('.zona');
  77  |     await expect(services).toHaveCount(6);
  78  |   });
  79  | 
  80  |   test('should handle network offline', async ({ page }) => {
> 81  |     await page.setOffline(true);
      |                ^ TypeError: page.setOffline is not a function
  82  | 
  83  |     await page.goto('/');
  84  |     await page.waitForLoadState('networkidle', { timeout: 10000 });
  85  | 
  86  |     await expect(page.locator('body')).toHaveClass(/api-error/);
  87  |     await expect(page.locator('#loading-overlay')).toBeHidden({ timeout: 10000 });
  88  | 
  89  |     await page.setOffline(false);
  90  |   });
  91  | 
  92  |   test('should recover when API comes back', async ({ page }) => {
  93  |     await page.route('http://localhost:1337/api/**', route => {
  94  |       route.abort('connectionrefused');
  95  |     });
  96  | 
  97  |     await page.goto('/');
  98  |     await page.waitForLoadState('networkidle');
  99  | 
  100 |     await expect(page.locator('body')).toHaveClass(/api-error/);
  101 | 
  102 |     await page.unroute('http://localhost:1337/api/**');
  103 |     await page.reload();
  104 |     await page.waitForLoadState('networkidle');
  105 | 
  106 |     await expect(page.locator('body')).not.toHaveClass(/api-error/);
  107 |   });
  108 | 
  109 |   test('should show fallback data even with API errors', async ({ page }) => {
  110 |     await page.route('http://localhost:1337/api/**', route => {
  111 |       route.abort('connectionrefused');
  112 |     });
  113 | 
  114 |     await page.goto('/');
  115 |     await page.waitForLoadState('networkidle');
  116 | 
  117 |     const heroTitle = page.locator('.geroj h1');
  118 |     await expect(heroTitle).toContainText('Брови');
  119 | 
  120 |     const services = page.locator('.zona');
  121 |     await expect(services).toHaveCount(6);
  122 | 
  123 |     const portfolioTabs = page.locator('.vkl button');
  124 |     await expect(portfolioTabs).toHaveCount(5);
  125 |   });
  126 | 
  127 |   test('calculator should work without API', async ({ page }) => {
  128 |     await page.route('http://localhost:1337/api/**', route => {
  129 |       route.abort('connectionrefused');
  130 |     });
  131 | 
  132 |     await page.goto('/');
  133 |     await page.waitForLoadState('networkidle');
  134 | 
  135 |     await page.locator('.zona input[data-imya="Брови"]').check();
  136 |     await expect(page.locator('#itog')).toContainText('от 290 Br');
  137 |   });
  138 | 
  139 |   test('WhatsApp/Telegram links should work without API', async ({ page }) => {
  140 |     await page.route('http://localhost:1337/api/**', route => {
  141 |       route.abort('connectionrefused');
  142 |     });
  143 | 
  144 |     await page.goto('/');
  145 |     await page.waitForLoadState('networkidle');
  146 | 
  147 |     await expect(page.locator('#wa')).toHaveAttribute('href', /wa\.me\/375298516756/);
  148 |     await expect(page.locator('#tg')).toHaveAttribute('href', 'https://t.me/katja_lami');
  149 |   });
  150 | 
  151 |   test('navigation should work without API', async ({ page }) => {
  152 |     await page.route('http://localhost:1337/api/**', route => {
  153 |       route.abort('connectionrefused');
  154 |     });
  155 | 
  156 |     await page.goto('/');
  157 |     await page.waitForLoadState('networkidle');
  158 | 
  159 |     await page.locator('.menu a:has-text("Контакты")').click();
  160 |     await expect(page.locator('section#kontakty')).toBeInViewport();
  161 |   });
  162 | });
```