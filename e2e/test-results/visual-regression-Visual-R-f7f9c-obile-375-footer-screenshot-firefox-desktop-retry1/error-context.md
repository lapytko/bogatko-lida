# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-regression.spec.ts >> Visual Regression: mobile-375 >> footer screenshot
- Location: tests\visual-regression.spec.ts:178:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Test source

```ts
  91  |         clip: await gallery.boundingBox() || undefined,
  92  |       });
  93  |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-gallery`, 0.1);
  94  | 
  95  |       expect(result.passed).toBe(true);
  96  |     });
  97  | 
  98  |     test('master section screenshot', async ({ page, visualHelper }) => {
  99  |       await page.goto('/');
  100 |       await page.waitForLoadState('networkidle');
  101 | 
  102 |       const master = page.locator('section.svet#master');
  103 |       await master.scrollIntoViewIfNeeded();
  104 |       await page.waitForTimeout(500);
  105 | 
  106 |       await visualHelper.takeScreenshot(`${viewport.name}-master`, {
  107 |         clip: await master.boundingBox() || undefined,
  108 |       });
  109 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-master`, 0.1);
  110 | 
  111 |       expect(result.passed).toBe(true);
  112 |     });
  113 | 
  114 |     test('reviews section screenshot', async ({ page, visualHelper }) => {
  115 |       await page.goto('/');
  116 |       await page.waitForLoadState('networkidle');
  117 | 
  118 |       const reviews = page.locator('section#otzyvy');
  119 |       await reviews.scrollIntoViewIfNeeded();
  120 |       await page.waitForTimeout(500);
  121 | 
  122 |       await visualHelper.takeScreenshot(`${viewport.name}-reviews`, {
  123 |         clip: await reviews.boundingBox() || undefined,
  124 |       });
  125 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-reviews`, 0.1);
  126 | 
  127 |       expect(result.passed).toBe(true);
  128 |     });
  129 | 
  130 |     test('training section screenshot', async ({ page, visualHelper }) => {
  131 |       await page.goto('/');
  132 |       await page.waitForLoadState('networkidle');
  133 | 
  134 |       const training = page.locator('section.svet#obuchenie');
  135 |       await training.scrollIntoViewIfNeeded();
  136 |       await page.waitForTimeout(500);
  137 | 
  138 |       await visualHelper.takeScreenshot(`${viewport.name}-training`, {
  139 |         clip: await training.boundingBox() || undefined,
  140 |       });
  141 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-training`, 0.1);
  142 | 
  143 |       expect(result.passed).toBe(true);
  144 |     });
  145 | 
  146 |     test('contacts section screenshot', async ({ page, visualHelper }) => {
  147 |       await page.goto('/');
  148 |       await page.waitForLoadState('networkidle');
  149 | 
  150 |       const contacts = page.locator('section#kontakty');
  151 |       await contacts.scrollIntoViewIfNeeded();
  152 |       await page.waitForTimeout(500);
  153 | 
  154 |       await visualHelper.takeScreenshot(`${viewport.name}-contacts`, {
  155 |         clip: await contacts.boundingBox() || undefined,
  156 |       });
  157 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-contacts`, 0.1);
  158 | 
  159 |       expect(result.passed).toBe(true);
  160 |     });
  161 | 
  162 |     test('FAQ section screenshot', async ({ page, visualHelper }) => {
  163 |       await page.goto('/');
  164 |       await page.waitForLoadState('networkidle');
  165 | 
  166 |       const faq = page.locator('section.svet#voprosy');
  167 |       await faq.scrollIntoViewIfNeeded();
  168 |       await page.waitForTimeout(500);
  169 | 
  170 |       await visualHelper.takeScreenshot(`${viewport.name}-faq`, {
  171 |         clip: await faq.boundingBox() || undefined,
  172 |       });
  173 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-faq`, 0.1);
  174 | 
  175 |       expect(result.passed).toBe(true);
  176 |     });
  177 | 
  178 |     test('footer screenshot', async ({ page, visualHelper }) => {
  179 |       await page.goto('/');
  180 |       await page.waitForLoadState('networkidle');
  181 | 
  182 |       const footer = page.locator('footer.podval');
  183 |       await footer.scrollIntoViewIfNeeded();
  184 |       await page.waitForTimeout(500);
  185 | 
  186 |       await visualHelper.takeScreenshot(`${viewport.name}-footer`, {
  187 |         clip: await footer.boundingBox() || undefined,
  188 |       });
  189 |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-footer`, 0.1);
  190 | 
> 191 |       expect(result.passed).toBe(true);
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  192 |     });
  193 |   });
  194 | }
  195 | 
  196 | test.describe('Cross-viewport visual comparison', () => {
  197 |   test('portfolio slider states', async ({ page, visualHelper }) => {
  198 |     for (const viewport of viewports) {
  199 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  200 |       await page.goto('/');
  201 |       await page.waitForLoadState('networkidle');
  202 | 
  203 |       const tabs = page.locator('.vkl button');
  204 | 
  205 |       for (let i = 0; i < 5; i++) {
  206 |         await tabs.nth(i).click();
  207 |         await page.waitForTimeout(300);
  208 | 
  209 |         const shtorka = page.locator('#shtorka');
  210 |         await visualHelper.takeScreenshot(`${viewport.name}-portfolio-tab-${i}`, {
  211 |           clip: await shtorka.boundingBox() || undefined,
  212 |         });
  213 | 
  214 |         const result = await visualHelper.compareWithBaseline(`${viewport.name}-portfolio-tab-${i}`, 0.1);
  215 |         expect(result.passed).toBe(true);
  216 |       }
  217 |     }
  218 |   });
  219 | 
  220 |   test('calculator states', async ({ page, visualHelper }) => {
  221 |     for (const viewport of viewports) {
  222 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  223 |       await page.goto('/');
  224 |       await page.waitForLoadState('networkidle');
  225 | 
  226 |       const calculator = page.locator('.zapros');
  227 |       await calculator.scrollIntoViewIfNeeded();
  228 |       await page.waitForTimeout(500);
  229 | 
  230 |       await visualHelper.takeScreenshot(`${viewport.name}-calculator-empty`, {
  231 |         clip: await calculator.boundingBox() || undefined,
  232 |       });
  233 | 
  234 |       let result = await visualHelper.compareWithBaseline(`${viewport.name}-calculator-empty`, 0.1);
  235 |       expect(result.passed).toBe(true);
  236 | 
  237 |       await page.locator('.zona input[data-imya="Брови"]').check();
  238 |       await page.locator('.zona input[data-imya="Губы"]').check();
  239 |       await page.waitForTimeout(300);
  240 | 
  241 |       await visualHelper.takeScreenshot(`${viewport.name}-calculator-filled`, {
  242 |         clip: await calculator.boundingBox() || undefined,
  243 |       });
  244 | 
  245 |       result = await visualHelper.compareWithBaseline(`${viewport.name}-calculator-filled`, 0.1);
  246 |       expect(result.passed).toBe(true);
  247 |     }
  248 |   });
  249 | 
  250 |   test('FAQ open/closed states', async ({ page, visualHelper }) => {
  251 |     for (const viewport of viewports) {
  252 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  253 |       await page.goto('/');
  254 |       await page.waitForLoadState('networkidle');
  255 | 
  256 |       const faqSection = page.locator('section.svet#voprosy');
  257 |       await faqSection.scrollIntoViewIfNeeded();
  258 |       await page.waitForTimeout(500);
  259 | 
  260 |       await visualHelper.takeScreenshot(`${viewport.name}-faq-closed`, {
  261 |         clip: await faqSection.boundingBox() || undefined,
  262 |       });
  263 | 
  264 |       let result = await visualHelper.compareWithBaseline(`${viewport.name}-faq-closed`, 0.1);
  265 |       expect(result.passed).toBe(true);
  266 | 
  267 |       const faqs = page.locator('.voprosy details');
  268 |       await faqs.nth(0).locator('summary').click();
  269 |       await faqs.nth(2).locator('summary').click();
  270 |       await page.waitForTimeout(300);
  271 | 
  272 |       await visualHelper.takeScreenshot(`${viewport.name}-faq-open`, {
  273 |         clip: await faqSection.boundingBox() || undefined,
  274 |       });
  275 | 
  276 |       result = await visualHelper.compareWithBaseline(`${viewport.name}-faq-open`, 0.1);
  277 |       expect(result.passed).toBe(true);
  278 |     }
  279 |   });
  280 | });
```