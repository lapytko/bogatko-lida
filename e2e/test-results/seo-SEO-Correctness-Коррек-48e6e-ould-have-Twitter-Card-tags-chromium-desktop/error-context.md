# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: seo.spec.ts >> SEO Correctness (Корректность SEO) >> should have Twitter Card tags
- Location: tests\seo.spec.ts:44:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: locator('meta[name="twitter:card"]')
Expected: "summary_large_image"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveAttribute" locator('meta[name="twitter:card"]') with timeout 5000ms
  - waiting for locator('meta[name="twitter:card"]')

```

```yaml
- banner:
  - link "EKATERINA BOGATKO Перманентный макияж · Лида":
    - /url: "#"
  - navigation "Разделы":
    - link "Работы":
      - /url: "#raboty"
    - link "Зоны и цены":
      - /url: "#ceny"
    - link "О мастере":
      - /url: "#master"
    - link "Обучение":
      - /url: "#obuchenie"
    - link "Контакты":
      - /url: "#kontakty"
  - link "Записаться":
    - /url: https://t.me/katja_lami
- main:
  - paragraph: Перманентный макияж в Лиде
  - heading "Брови, губы и стрелки, которые не нужно рисовать по утрам" [level=1]:
    - text: Брови, губы и стрелки, которые
    - emphasis: не нужно рисовать
    - text: по утрам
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
  - heading "Потяните шторку и сравните сами" [level=2]:
    - text: Потяните шторку и сравните
    - emphasis: сами
  - paragraph: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
  - tablist "Работы":
    - tab "Губы" [selected]
    - tab "Стрелки"
    - tab "Старая стрелка"
    - tab "Серые брови"
    - tab "Брови"
  - 'img "Было: Перманент губ: бледный контур стал ровным и ярким."'
  - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким."'
  - text: Было Стало
  - slider "Сравнить было и стало"
  - paragraph: "Перманент губ: бледный контур стал ровным и ярким."
  - paragraph: Зоны и цены
  - heading "Отметьте, что хотите, и отправьте одним сообщением" [level=2]:
    - text: Отметьте, что хотите, и отправьте
    - emphasis: одним сообщением
  - paragraph: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
  - article:
    - 'img "Брови: работа Екатерины"'
    - heading "Брови" [level=3]
    - text: 290 Br
    - paragraph: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - article:
    - 'img "Губы: работа Екатерины"'
    - heading "Губы" [level=3]
    - text: 290 Br
    - paragraph: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - article:
    - 'img "Веки: работа Екатерины"'
    - heading "Веки" [level=3]
    - text: 190 Br
    - paragraph: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - article:
    - 'img "Исправить старый татуаж: работа Екатерины"'
    - heading "Исправить старый татуаж" [level=3]
    - text: 260 Br
    - paragraph: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - article:
    - 'img "Удаление татуажа: работа Екатерины"'
    - heading "Удаление татуажа" [level=3]
    - text: 80 Br
    - paragraph: "Когда перекрыть нельзя: сначала выводим старый пигмент."
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - article:
    - 'img "Ламинирование ресниц: работа Екатерины"'
    - heading "Ламинирование ресниц" [level=3]
    - text: 60 Br
    - paragraph: Изгиб и уход за ресницами без наращивания.
    - checkbox "Добавить в запрос"
    - text: Добавить в запрос
  - heading "Ваш запрос" [level=3]
  - text: 0 Br
  - paragraph: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
  - link "Отправить в WhatsApp":
    - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
  - link "Telegram (текст скопируется)":
    - /url: https://t.me/katja_lami
  - paragraph: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
  - figure:
    - img "Перманент губ, крупный план"
  - figure:
    - img "Межресничка, крупный план"
  - figure:
    - img "Межресничка и ресницы, крупный план"
  - figure:
    - 'img "Стрелки и межресничка: три работы"'
  - figure:
    - img "Ламинирование ресниц"
  - figure:
    - img "Екатерина в студии"
  - paragraph: О мастере
  - heading "Екатерина, мастер-инструктор" [level=2]:
    - text: Екатерина,
    - emphasis: мастер-инструктор
  - paragraph: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
  - blockquote: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант» Ольга, отзыв на Яндекс Картах
  - list:
    - listitem: Бесплатная консультация и эскиз
    - listitem: Перекрытие синих, серых и цветных бровей
    - listitem: Трихопигментация
    - listitem: Подарочные сертификаты на любую услугу
    - listitem: Оплата картой или наличными
    - listitem: Парковка рядом, Wi-Fi в студии
  - paragraph: Отзывы
  - heading "Что пишут клиентки" [level=2]:
    - text: Что пишут
    - emphasis: клиентки
  - text: 4,7 10 оценок на Яндекс Картах
  - figure:
    - paragraph: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
    - paragraph: Анна, 2024
  - figure:
    - paragraph: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
    - paragraph: Мария, 2024
  - figure:
    - paragraph: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
    - paragraph: Елена, 2024
  - figure:
    - paragraph: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
    - paragraph: Ольга, 2023
  - paragraph: Обучение
  - heading "Хотите сами стать мастером? Научу" [level=2]:
    - text: Хотите сами стать мастером?
    - emphasis: Научу
  - paragraph: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
  - article:
    - heading "Перманент с нуля" [level=3]
    - paragraph: Индивидуально, около месяца
    - list:
      - listitem: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
      - listitem: "Губы база: 2 дня, 3 модели"
      - listitem: "Межресничка: 1 день интенсивной отработки"
      - listitem: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
  - article:
    - heading "Повышение по перманенту" [level=3]
    - paragraph: Для действующих мастеров
    - list:
      - listitem: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
      - listitem: "МК брови, губы или глаза: 1 день, 1 модель"
      - listitem: МК «Возрастная кожа»
      - listitem: "МК «Перекрытие бровей»: работа с цветом"
  - article:
    - heading "Ламинирование и брови" [level=3]
    - paragraph: Дополнительный доход в прайс
    - list:
      - listitem: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
      - listitem: "Бровист: экспресс за 1 день, 3 отработки"
      - listitem: МК по скорости и валикам
  - text: Курсы от 450 Br
  - link "Узнать программу":
    - /url: https://t.me/katja_lami
  - paragraph: Как добраться
  - heading "Лида, ул. 7 Ноября, 8к1" [level=2]
  - list:
    - listitem: Остановка «Районная поликлиника», 244 м
    - listitem: Рядом есть парковка
    - listitem: Вторник–суббота, 11:00–20:00, по предварительной записи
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
  3   | test.describe('SEO Correctness (Корректность SEO)', () => {
  4   |   test.beforeEach(async ({ page }) => {
  5   |     await page.goto('/');
  6   |     await page.waitForLoadState('networkidle');
  7   |   });
  8   | 
  9   |   test('should have proper HTML lang attribute', async ({ page }) => {
  10  |     await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  11  |   });
  12  | 
  13  |   test('should have unique page title', async ({ page }) => {
  14  |     await expect(page).toHaveTitle(/Перманентный макияж в Лиде/);
  15  |   });
  16  | 
  17  |   test('should have meta description', async ({ page }) => {
  18  |     const metaDesc = page.locator('meta[name="description"]');
  19  |     await expect(metaDesc).toHaveAttribute('content', /.+/);
  20  |     const content = await metaDesc.getAttribute('content');
  21  |     expect(content?.length).toBeGreaterThan(50);
  22  |     expect(content?.length).toBeLessThanOrEqual(160);
  23  |   });
  24  | 
  25  |   test('should have viewport meta tag', async ({ page }) => {
  26  |     await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', /width=device-width/);
  27  |   });
  28  | 
  29  |   test('should have theme-color meta tag', async ({ page }) => {
  30  |     await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0c1a1c');
  31  |   });
  32  | 
  33  |   test('should have robots meta tag', async ({ page }) => {
  34  |     await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  35  |   });
  36  | 
  37  |   test('should have Open Graph tags', async ({ page }) => {
  38  |     await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
  39  |     await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
  40  |     await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /.png$/);
  41  |     await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  42  |   });
  43  | 
  44  |   test('should have Twitter Card tags', async ({ page }) => {
> 45  |     await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      |                                                             ^ Error: expect(locator).toHaveAttribute(expected) failed
  46  |   });
  47  | 
  48  |   test('should have canonical URL', async ({ page }) => {
  49  |     const canonical = page.locator('link[rel="canonical"]');
  50  |     if (await canonical.count() > 0) {
  51  |       await expect(canonical).toHaveAttribute('href', /https?:\/\//);
  52  |     }
  53  |   });
  54  | 
  55  |   test('should have JSON-LD structured data for BeautySalon', async ({ page }) => {
  56  |     const scripts = page.locator('script[type="application/ld+json"]');
  57  |     await expect(scripts).toHaveCount(2);
  58  | 
  59  |     const firstScript = await scripts.first().textContent();
  60  |     const data = JSON.parse(firstScript!);
  61  | 
  62  |     expect(data['@context']).toBe('https://schema.org');
  63  |     expect(data['@type']).toBe('BeautySalon');
  64  |     expect(data.name).toContain('Екатерины Богатко');
  65  |     expect(data.url).toContain('chernovik');
  66  |     expect(data.telephone).toBe('+375298516756');
  67  |     expect(data.priceRange).toBe('60–290 BYN');
  68  |     expect(data.address).toBeTruthy();
  69  |     expect(data.address.streetAddress).toContain('7 Ноября');
  70  |     expect(data.address.addressLocality).toBe('Лида');
  71  |     expect(data.geo).toBeTruthy();
  72  |     expect(data.geo.latitude).toBe(53.892285);
  73  |     expect(data.geo.longitude).toBe(25.294299);
  74  |     expect(data.openingHoursSpecification).toBeTruthy();
  75  |     expect(data.aggregateRating).toBeTruthy();
  76  |     expect(data.makesOffer).toBeTruthy();
  77  |   });
  78  | 
  79  |   test('should have JSON-LD structured data for FAQPage', async ({ page }) => {
  80  |     const scripts = page.locator('script[type="application/ld+json"]');
  81  |     const secondScript = await scripts.nth(1).textContent();
  82  |     const data = JSON.parse(secondScript!);
  83  | 
  84  |     expect(data['@context']).toBe('https://schema.org');
  85  |     expect(data['@type']).toBe('FAQPage');
  86  |     expect(data.mainEntity).toBeTruthy();
  87  |     expect(Array.isArray(data.mainEntity)).toBe(true);
  88  |     expect(data.mainEntity.length).toBe(6);
  89  | 
  90  |     for (const faq of data.mainEntity) {
  91  |       expect(faq['@type']).toBe('Question');
  92  |       expect(faq.name).toBeTruthy();
  93  |       expect(faq.acceptedAnswer).toBeTruthy();
  94  |       expect(faq.acceptedAnswer['@type']).toBe('Answer');
  95  |       expect(faq.acceptedAnswer.text).toBeTruthy();
  96  |     }
  97  |   });
  98  | 
  99  |   test('should have proper heading hierarchy', async ({ page }) => {
  100 |     const h1 = page.locator('h1');
  101 |     await expect(h1).toHaveCount(1);
  102 | 
  103 |     const h2s = page.locator('h2');
  104 |     const h2Count = await h2s.count();
  105 |     expect(h2Count).toBeGreaterThanOrEqual(6);
  106 | 
  107 |     for (let i = 0; i < h2Count; i++) {
  108 |       const text = await h2s.nth(i).textContent();
  109 |       expect(text?.trim().length).toBeGreaterThan(0);
  110 |     }
  111 |   });
  112 | 
  113 |   test('images should have alt attributes', async ({ page }) => {
  114 |     const images = page.locator('img');
  115 |     const count = await images.count();
  116 | 
  117 |     for (let i = 0; i < count; i++) {
  118 |       const img = images.nth(i);
  119 |       const alt = await img.getAttribute('alt');
  120 |       expect(alt).toBeTruthy();
  121 |       expect(alt?.length).toBeGreaterThan(0);
  122 |     }
  123 |   });
  124 | 
  125 |   test('should have preload for hero image', async ({ page }) => {
  126 |     const preload = page.locator('link[rel="preload"][as="image"]');
  127 |     await expect(preload).toHaveAttribute('href', 'assets/images/geroj.webp');
  128 |   });
  129 | 
  130 |   test('should have sitemap reference', async ({ page }) => {
  131 |     const sitemap = page.locator('link[rel="sitemap"]');
  132 |     if (await sitemap.count() > 0) {
  133 |       await expect(sitemap).toHaveAttribute('href', /sitemap\.xml/);
  134 |     }
  135 |   });
  136 | 
  137 |   test('should have proper link rel attributes', async ({ page }) => {
  138 |     const externalLinks = page.locator('a[href^="http"]:not([href*="localhost"])');
  139 |     const count = await externalLinks.count();
  140 | 
  141 |     for (let i = 0; i < count; i++) {
  142 |       const link = externalLinks.nth(i);
  143 |       const rel = await link.getAttribute('rel');
  144 |       const target = await link.getAttribute('target');
  145 | 
```