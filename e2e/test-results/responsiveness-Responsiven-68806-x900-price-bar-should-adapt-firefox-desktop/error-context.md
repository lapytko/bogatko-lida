# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsiveness.spec.ts >> Responsiveness: Desktop Medium (1440x900) >> price bar should adapt
- Location: tests\responsiveness.spec.ts:62:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "1fr"
Received string:    "282px 282px 282px 282px"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e4] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e5]: EKATERINA BOGATKO
        - generic [ref=e6]: Перманентный макияж · Лида
      - navigation "Разделы" [ref=e7]:
        - link "Работы" [ref=e8] [cursor=pointer]:
          - /url: "#raboty"
        - link "Зоны и цены" [ref=e9] [cursor=pointer]:
          - /url: "#ceny"
        - link "О мастере" [ref=e10] [cursor=pointer]:
          - /url: "#master"
        - link "Обучение" [ref=e11] [cursor=pointer]:
          - /url: "#obuchenie"
        - link "Контакты" [ref=e12] [cursor=pointer]:
          - /url: "#kontakty"
      - link "Записаться" [ref=e13] [cursor=pointer]:
        - /url: https://t.me/katja_lami
  - main [ref=e17]:
    - generic [ref=e19]:
      - generic [ref=e20]:
        - paragraph [ref=e21]: Перманентный макияж в Лиде
        - heading [level=1] [ref=e22]:
          - text: Брови, губы и стрелки, которые
          - emphasis [ref=e23]: не нужно рисовать
          - text: по утрам
        - paragraph [ref=e24]: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
        - generic [ref=e25]:
          - link "Записаться на консультацию" [ref=e26] [cursor=pointer]:
            - /url: https://t.me/katja_lami
          - link "Смотреть «было / стало»" [ref=e30] [cursor=pointer]:
            - /url: "#raboty"
        - generic [ref=e34]:
          - generic [ref=e35]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e38]: Вт–Сб 11:00–20:00
          - generic [ref=e42]: ул. 7 Ноября, 8к1
      - generic [ref=e46]:
        - img "Екатерина, мастер перманентного макияжа" [ref=e47]
        - paragraph [ref=e48]:
          - generic [ref=e49]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=e51]:
      - generic [ref=e52]:
        - generic [ref=e53]: 290 Br
        - text: брови или губы
      - generic [ref=e54]:
        - generic [ref=e55]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e56]:
        - generic [ref=e57]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e58]:
        - generic [ref=e59]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e61]:
      - generic [ref=e62]:
        - generic [ref=e63]:
          - paragraph [ref=e64]: Было / стало
          - heading [level=2] [ref=e65]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e66]: сами
        - paragraph [ref=e67]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e68]:
        - tab "Губы" [selected] [ref=e69] [cursor=pointer]
        - tab "Стрелки" [ref=e70] [cursor=pointer]
        - tab "Старая стрелка" [ref=e71] [cursor=pointer]
        - tab "Серые брови" [ref=e72] [cursor=pointer]
        - tab "Брови" [ref=e73] [cursor=pointer]
      - generic [ref=e74]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e75]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e76]'
        - generic [ref=e77]: Было
        - generic [ref=e78]: Стало
        - slider "Сравнить было и стало" [ref=e80]
      - paragraph [ref=e85]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e87]:
      - generic [ref=e88]:
        - generic [ref=e89]:
          - paragraph [ref=e90]: Зоны и цены
          - heading [level=2] [ref=e91]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e92]: одним сообщением
        - paragraph [ref=e93]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e94]:
        - article [ref=e95]:
          - 'img "Брови: работа Екатерины" [ref=e96]'
          - generic [ref=e97]:
            - generic [ref=e98]:
              - heading "Брови" [level=3] [ref=e99]
              - generic [ref=e100]: 290 Br
            - paragraph [ref=e101]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e102] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e103]
              - text: Добавить в запрос
        - article [ref=e104]:
          - 'img "Губы: работа Екатерины" [ref=e105]'
          - generic [ref=e106]:
            - generic [ref=e107]:
              - heading "Губы" [level=3] [ref=e108]
              - generic [ref=e109]: 290 Br
            - paragraph [ref=e110]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e111] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e112]
              - text: Добавить в запрос
        - article [ref=e113]:
          - 'img "Веки: работа Екатерины" [ref=e114]'
          - generic [ref=e115]:
            - generic [ref=e116]:
              - heading "Веки" [level=3] [ref=e117]
              - generic [ref=e118]: 190 Br
            - paragraph [ref=e119]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e120] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e121]
              - text: Добавить в запрос
        - article [ref=e122]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e123]'
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "Исправить старый татуаж" [level=3] [ref=e126]
              - generic [ref=e127]: 260 Br
            - paragraph [ref=e128]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e129] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e130]
              - text: Добавить в запрос
        - article [ref=e131]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e132]'
          - generic [ref=e133]:
            - generic [ref=e134]:
              - heading "Удаление татуажа" [level=3] [ref=e135]
              - generic [ref=e136]: 80 Br
            - paragraph [ref=e137]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e138] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e139]
              - text: Добавить в запрос
        - article [ref=e140]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e141]'
          - generic [ref=e142]:
            - generic [ref=e143]:
              - heading "Ламинирование ресниц" [level=3] [ref=e144]
              - generic [ref=e145]: 60 Br
            - paragraph [ref=e146]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e147] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e148]
              - text: Добавить в запрос
      - generic [ref=e149]:
        - generic [ref=e150]:
          - heading "Ваш запрос" [level=3] [ref=e151]
          - generic [ref=e152]: 0 Br
          - paragraph [ref=e153]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e154]:
          - link "Отправить в WhatsApp" [ref=e155] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e158] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e162]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e165]:
      - figure [ref=e166]:
        - img "Перманент губ, крупный план" [ref=e167]
      - figure [ref=e168]:
        - img "Межресничка, крупный план" [ref=e169]
      - figure [ref=e170]:
        - img "Межресничка и ресницы, крупный план" [ref=e171]
      - figure [ref=e172]:
        - 'img "Стрелки и межресничка: три работы" [ref=e173]'
      - figure [ref=e174]:
        - img "Ламинирование ресниц" [ref=e175]
    - generic [ref=e177]:
      - figure [ref=e178]:
        - img "Екатерина в студии" [ref=e179]
      - generic [ref=e180]:
        - paragraph [ref=e181]: О мастере
        - heading [level=2] [ref=e182]:
          - text: Екатерина,
          - emphasis [ref=e183]: мастер-инструктор
        - paragraph [ref=e184]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e185]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e186]:
          - listitem [ref=e187]:
            - generic [ref=e191]: Бесплатная консультация и эскиз
          - listitem [ref=e192]:
            - generic [ref=e195]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e196]:
            - generic [ref=e199]: Трихопигментация
          - listitem [ref=e200]:
            - generic [ref=e206]: Подарочные сертификаты на любую услугу
          - listitem [ref=e207]:
            - generic [ref=e211]: Оплата картой или наличными
          - listitem [ref=e212]:
            - generic [ref=e218]: Парковка рядом, Wi-Fi в студии
    - generic [ref=e220]:
      - generic [ref=e221]:
        - generic [ref=e222]:
          - paragraph [ref=e223]: Отзывы
          - heading [level=2] [ref=e224]:
            - text: Что пишут
            - emphasis [ref=e225]: клиентки
        - generic [ref=e226]:
          - generic [ref=e227]: 4,7
          - generic [ref=e228]: 10 оценокна Яндекс Картах
      - generic [ref=e229]:
        - figure [ref=e230]:
          - generic "5 звёзд" [ref=e231]
          - paragraph [ref=e244]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=e245]: Анна, 2024
        - figure [ref=e246]:
          - generic "5 звёзд" [ref=e247]
          - paragraph [ref=e260]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=e261]: Мария, 2024
        - figure [ref=e262]:
          - generic "5 звёзд" [ref=e263]
          - paragraph [ref=e276]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=e277]: Елена, 2024
        - figure [ref=e278]:
          - generic "5 звёзд" [ref=e279]
          - paragraph [ref=e292]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=e293]: Ольга, 2023
    - generic [ref=e295]:
      - generic [ref=e296]:
        - generic [ref=e297]:
          - paragraph [ref=e298]: Обучение
          - heading [level=2] [ref=e303]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e304]: Научу
        - paragraph [ref=e305]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e306]:
        - article [ref=e307]:
          - heading "Перманент с нуля" [level=3] [ref=e308]
          - paragraph [ref=e309]: Индивидуально, около месяца
          - list [ref=e310]:
            - listitem [ref=e311]:
              - generic [ref=e314]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e315]:
              - generic [ref=e318]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e319]:
              - generic [ref=e322]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e323]:
              - generic [ref=e326]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e327]:
          - heading "Повышение по перманенту" [level=3] [ref=e328]
          - paragraph [ref=e329]: Для действующих мастеров
          - list [ref=e330]:
            - listitem [ref=e331]:
              - generic [ref=e334]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e335]:
              - generic [ref=e338]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e339]:
              - generic [ref=e342]: МК «Возрастная кожа»
            - listitem [ref=e343]:
              - generic [ref=e346]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e347]:
          - heading "Ламинирование и брови" [level=3] [ref=e348]
          - paragraph [ref=e349]: Дополнительный доход в прайс
          - list [ref=e350]:
            - listitem [ref=e351]:
              - generic [ref=e354]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e355]:
              - generic [ref=e358]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e359]:
              - generic [ref=e362]: МК по скорости и валикам
      - generic [ref=e363]:
        - generic [ref=e364]: Курсы от 450 Br
        - link "Узнать программу" [ref=e365] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e370]:
      - generic [ref=e371]:
        - paragraph [ref=e372]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e376]
        - list [ref=e377]:
          - listitem [ref=e378]:
            - generic [ref=e387]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e388]:
            - generic [ref=e394]: Рядом есть парковка
          - listitem [ref=e395]:
            - generic [ref=e399]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=e401] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e405]:
        - link "Telegram @katja_lami" [ref=e406] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e407]: Telegram
          - generic [ref=e411]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=e412] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e413]: WhatsApp
          - generic [ref=e416]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e417] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e418]: Viber
          - generic [ref=e421]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e422] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=e423]: Позвонить
          - generic [ref=e426]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=e427] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e428]: Instagram
          - generic [ref=e433]: "@ekarerina_bogatko_pm"
    - generic [ref=e435]:
      - generic [ref=e437]:
        - paragraph [ref=e438]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e439]
      - generic [ref=e440]:
        - group [ref=e441]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e442] [cursor=pointer]
        - group [ref=e446]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e447] [cursor=pointer]
        - group [ref=e451]:
          - generic "Консультация платная?" [ref=e452] [cursor=pointer]
        - group [ref=e456]:
          - generic "Где находится студия и когда работает?" [ref=e457] [cursor=pointer]
        - group [ref=e461]:
          - generic "Как записаться?" [ref=e462] [cursor=pointer]
        - group [ref=e466]:
          - generic "Есть ли обучение перманенту?" [ref=e467] [cursor=pointer]
  - contentinfo [ref=e471]:
    - generic [ref=e472]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e473] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e474]: EKATERINA BOGATKO
        - generic [ref=e475]: Перманентный макияж · Лида
      - paragraph [ref=e476]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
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
  52  |         await expect(headerBtn).toBeVisible();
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
> 68  |         expect(columns).toContain('1fr');
      |                         ^ Error: expect(received).toContain(expected) // indexOf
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
  153 |       const contacts = page.locator('.gde');
  154 |       await expect(contacts).toBeVisible();
  155 | 
  156 |       if (viewport.width >= 768) {
  157 |         const columns = await contacts.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  158 |         expect(columns.split(' ').length).toBe(2);
  159 |       } else {
  160 |         const columns = await contacts.evaluate(el => getComputedStyle(el).gridTemplateColumns);
  161 |         expect(columns).toBe('1fr');
  162 |       }
  163 |     });
  164 | 
  165 |     test('FAQ should be readable', async ({ page }) => {
  166 |       const faq = page.locator('.voprosy details');
  167 |       await expect(faq).toHaveCount(6);
  168 | 
```