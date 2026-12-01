# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api-unavailable.spec.ts >> API Unavailable Handling (Недоступность API) >> should recover when API comes back
- Location: tests\api-unavailable.spec.ts:92:3

# Error details

```
Error: expect(locator).toHaveClass(expected) failed

Locator: locator('body')
Expected pattern: /api-error/
Received string:  ""
Timeout: 5000ms

Call log:
  - Expect "toHaveClass" locator('body') with timeout 5000ms
  - waiting for locator('body')
    13 × locator resolved to <body>…</body>
       - unexpected value ""

```

```yaml
- banner:
  - link "EKATERINA BOGATKO Перманентный макияж · Лида":
    - /url: "#"
  - navigation "Разделы"
  - link "Записаться":
    - /url: https://t.me/katja_lami
- main:
  - paragraph: Перманентный макияж в Лиде
  - heading "Брови, губы и стрелки, которые не нужно рисовать по утрам" [level=1]
  - paragraph: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
  - link "Записаться на консультацию":
    - /url: https://t.me/katja_lami
  - link "Смотреть «было / стало»":
    - /url: "#raboty"
  - text: 4,7 · 10 оценок на Яндекс Картах Вт–Сб 11:00–20:00 ул. 7 Ноября, 8к1
  - img "Екатерина, мастер перманентного макияжа"
  - paragraph: Екатерина Мастер-инструктор по перманенту и ламинированию
  - text: 290 Br брови или губы от 190 Br межресничка и стрелки от 260 Br перекрытие старого татуажа 0 Br консультация и эскиз
  - paragraph: Было / стало
  - heading "Потяните шторку и сравните сами" [level=2]
  - paragraph: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
  - tablist "Работы"
  - 'img "Было: Перманент губ: бледный контур стал ровным и ярким."'
  - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким."'
  - text: Было Стало
  - slider "Сравнить было и стало"
  - paragraph: "Перманент губ: бледный контур стал ровным и ярким."
  - paragraph: Зоны и цены
  - heading "Отметьте, что хотите, и отправьте одним сообщением" [level=2]
  - paragraph: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
  - article
  - article
  - article
  - article
  - article
  - article
  - heading "Ваш запрос" [level=3]
  - text: 0 Br
  - paragraph: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
  - link "Отправить в WhatsApp":
    - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
  - link "Telegram (текст скопируется)":
    - /url: https://t.me/katja_lami
  - paragraph: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
  - figure
  - figure
  - figure
  - figure
  - figure
  - figure
  - paragraph: О мастере
  - heading "Екатерина, мастер-инструктор" [level=2]
  - paragraph: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
  - blockquote: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант» Ольга, отзыв на Яндекс Картах
  - list
  - paragraph: Отзывы
  - heading "Что пишут клиентки" [level=2]
  - text: 4,7 10 оценок на Яндекс Картах
  - figure
  - figure
  - figure
  - figure
  - paragraph: Обучение
  - heading "Хотите сами стать мастером? Научу" [level=2]
  - paragraph: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
  - article
  - article
  - article
  - text: Курсы от 450 Br
  - link "Узнать программу":
    - /url: https://t.me/katja_lami
  - paragraph: Как добраться
  - heading "Лида, ул. 7 Ноября, 8к1" [level=2]
  - list
  - link "Открыть на Яндекс Картах":
    - /url: https://yandex.ru/maps/org/56931972974/
  - link "Telegram @katja_lami":
    - /url: https://t.me/katja_lami
  - link "WhatsApp +375 29 851-67-56":
    - /url: https://wa.me/375298516756
  - link "Viber +375 29 851-67-56":
    - /url: viber://chat?number=%2B375298516756
  - link "Позвонить +375 29 851-67-56":
    - /url: tel:+375298516756
  - link "Instagram @ekarerina_bogatko_pm":
    - /url: https://www.instagram.com/ekarerina_bogatko_pm
  - paragraph: Вопросы
  - heading "Коротко о главном" [level=2]
  - group: Сколько стоит перманент бровей в Лиде?
  - group: Можно ли исправить старый или неудачный татуаж?
  - group: Консультация платная?
  - group: Где находится студия и когда работает?
  - group: Как записаться?
  - group: Есть ли обучение перманенту?
- contentinfo:
  - link "EKATERINA BOGATKO Перманентный макияж · Лида":
    - /url: "#"
  - paragraph: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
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
  81  |     await page.setOffline(true);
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
> 100 |     await expect(page.locator('body')).toHaveClass(/api-error/);
      |                                        ^ Error: expect(locator).toHaveClass(expected) failed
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