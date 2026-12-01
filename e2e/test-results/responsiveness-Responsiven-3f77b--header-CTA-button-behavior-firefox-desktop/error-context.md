# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsiveness.spec.ts >> Responsiveness: Tablet Portrait (768x1024) >> header CTA button behavior
- Location: tests\responsiveness.spec.ts:49:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('.shapka .btn')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" locator('.shapka .btn') with timeout 5000ms
  - waiting for locator('.shapka .btn')
    10 × locator resolved to <a class="btn" rel="noopener" target="_blank" href="https://t.me/katja_lami">…</a>
       - unexpected value "hidden"

```

```yaml
- banner:
  - link "EKATERINA BOGATKO Перманентный макияж · Лида":
    - /url: "#"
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
- link "Записаться на консультацию":
  - /url: https://t.me/katja_lami
```

# Test source

```ts
  1   | import { test, expect } from './fixtures';
  2   | 
  3   | const viewports = [
  4   |   { name: 'Desktop Large', width: 1920, height: 1080 },
  5   |   { name: 'Desktop Medium', width: 1440, height: 900 },
  6   |   { name: 'Tablet Landscape', width: 1024, height: 768 },
  7   |   { name: 'Tablet Portrait', width: 768, height: 1024 },
  8   |   { name: 'Mobile Large', width: 414, height: 896 },
  9   |   { name: 'Mobile Medium', width: 393, height: 852 },
  10  |   { name: 'Mobile Small', width: 375, height: 667 },
  11  | ];
  12  | 
  13  | for (const viewport of viewports) {
  14  |   test.describe(`Responsiveness: ${viewport.name} (${viewport.width}x${viewport.height})`, () => {
  15  |     test.use({ viewport: { width: viewport.width, height: viewport.height } });
  16  | 
  17  |     test.beforeEach(async ({ page }) => {
  18  |       await page.goto('/');
  19  |       await page.waitForLoadState('networkidle');
  20  |     });
  21  | 
  22  |     test('should not have horizontal overflow', async ({ page }) => {
  23  |       const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  24  |       expect(bodyWidth).toBeLessThanOrEqual(viewport.width);
  25  |     });
  26  | 
  27  |     test('hero section should be visible and readable', async ({ page }) => {
  28  |       const hero = page.locator('section.geroj');
  29  |       await expect(hero).toBeVisible();
  30  | 
  31  |       const h1 = hero.locator('h1');
  32  |       await expect(h1).toBeVisible();
  33  |       const h1Text = await h1.textContent();
  34  |       expect(h1Text?.length).toBeGreaterThan(0);
  35  |     });
  36  | 
  37  |     test('navigation should be accessible', async ({ page }) => {
  38  |       if (viewport.width >= 1024) {
  39  |         const menu = page.locator('.menu');
  40  |         await expect(menu).toBeVisible();
  41  |         const menuLinks = menu.locator('a');
  42  |         await expect(menuLinks).toHaveCount(5);
  43  |       } else {
  44  |         const menu = page.locator('.menu');
  45  |         await expect(menu).toBeHidden();
  46  |       }
  47  |     });
  48  | 
  49  |     test('header CTA button behavior', async ({ page }) => {
  50  |       if (viewport.width >= 768) {
  51  |         const headerBtn = page.locator('.shapka .btn');
> 52  |         await expect(headerBtn).toBeVisible();
      |                                 ^ Error: expect(locator).toBeVisible() failed
  53  |       } else {
  54  |         const headerBtn = page.locator('.shapka .btn');
  55  |         await expect(headerBtn).toBeHidden();
  56  | 
  57  |         const stickyBtn = page.locator('.niz .btn');
  58  |         await expect(stickyBtn).toBeVisible();
  59  |       }
  60  |     });
  61  | 
  62  |     test('price bar should adapt', async ({ page }) => {
  63  |       const polosa = page.locator('.polosa .ob');
  64  |       await expect(polosa).toBeVisible();
  65  | 
  66  |       if (viewport.width >= 768) {
  67  |         const columns = await polosa.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  68  |         expect(columns).toContain('1fr');
  69  |       }
  70  |     });
  71  | 
  72  |     test('portfolio section should work', async ({ page }) => {
  73  |       const portfolio = page.locator('section.svet#raboty');
  74  |       await expect(portfolio).toBeVisible();
  75  | 
  76  |       const tabs = portfolio.locator('.vkl button');
  77  |       await expect(tabs).toHaveCount(5);
  78  | 
  79  |       const shtorka = portfolio.locator('#shtorka');
  80  |       await expect(shtorka).toBeVisible();
  81  | 
  82  |       const ruchka = portfolio.locator('.ruchka');
  83  |       await expect(ruchka).toBeVisible();
  84  |     });
  85  | 
  86  |     test('services grid should adapt', async ({ page }) => {
  87  |       const services = page.locator('.zony');
  88  |       await expect(services).toBeVisible();
  89  | 
  90  |       const zones = services.locator('.zona');
  91  |       await expect(zones).toHaveCount(6);
  92  | 
  93  |       if (viewport.width >= 1024) {
  94  |         const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  95  |         expect(columns.split(' ').length).toBe(3);
  96  |       } else if (viewport.width >= 768) {
  97  |         const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  98  |         expect(columns.split(' ').length).toBe(2);
  99  |       } else {
  100 |         const columns = await services.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  101 |         expect(columns).toBe('1fr');
  102 |       }
  103 |     });
  104 | 
  105 |     test('gallery should adapt', async ({ page }) => {
  106 |       const gallery = page.locator('.galereya');
  107 |       await expect(gallery).toBeVisible();
  108 | 
  109 |       const figures = gallery.locator('figure');
  110 |       await expect(figures).toHaveCount(5);
  111 |     });
  112 | 
  113 |     test('master section should adapt', async ({ page }) => {
  114 |       const master = page.locator('section.svet#master .ob.master');
  115 |       await expect(master).toBeVisible();
  116 | 
  117 |       if (viewport.width >= 768) {
  118 |         const columns = await master.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  119 |         expect(columns.split(' ').length).toBe(2);
  120 |       } else {
  121 |         const columns = await master.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  122 |         expect(columns).toBe('1fr');
  123 |       }
  124 |     });
  125 | 
  126 |     test('reviews should adapt', async ({ page }) => {
  127 |       const reviews = page.locator('.otzyvy');
  128 |       await expect(reviews).toBeVisible();
  129 | 
  130 |       if (viewport.width >= 768) {
  131 |         const columns = await reviews.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  132 |         expect(columns.split(' ').length).toBe(2);
  133 |       } else {
  134 |         const columns = await reviews.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  135 |         expect(columns).toBe('1fr');
  136 |       }
  137 |     });
  138 | 
  139 |     test('training cards should adapt', async ({ page }) => {
  140 |       const training = page.locator('.kursy');
  141 |       await expect(training).toBeVisible();
  142 | 
  143 |       if (viewport.width >= 1024) {
  144 |         const columns = await training.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  145 |         expect(columns.split(' ').length).toBe(3);
  146 |       } else {
  147 |         const columns = await training.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  148 |         expect(columns).toBe('1fr');
  149 |       }
  150 |     });
  151 | 
  152 |     test('contacts section should adapt', async ({ page }) => {
```