# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> Portfolio Functionality >> before/after slider should work with mouse
- Location: tests\portfolio.spec.ts:44:3

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 50
Received:   NaN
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
  3   | test.describe('Portfolio Functionality', () => {
  4   |   test.beforeEach(async ({ page }) => {
  5   |     await page.goto('/');
  6   |     await page.waitForLoadState('networkidle');
  7   |   });
  8   | 
  9   |   test('should have 5 portfolio tabs', async ({ page }) => {
  10  |     const tabs = page.locator('.vkl button');
  11  |     await expect(tabs).toHaveCount(5);
  12  | 
  13  |     const expectedCategories = ['Губы', 'Стрелки', 'Старая стрелка', 'Серые брови', 'Брови'];
  14  |     for (let i = 0; i < expectedCategories.length; i++) {
  15  |       await expect(tabs.nth(i)).toContainText(expectedCategories[i]);
  16  |     }
  17  |   });
  18  | 
  19  |   test('first tab should be active by default', async ({ page }) => {
  20  |     const firstTab = page.locator('.vkl button').first();
  21  |     await expect(firstTab).toHaveAttribute('aria-selected', 'true');
  22  |   });
  23  | 
  24  |   test('should switch between portfolio works', async ({ page }) => {
  25  |     const tabs = page.locator('.vkl button');
  26  |     const beforeImg = page.locator('.shtorka .do');
  27  |     const afterImg = page.locator('.shtorka .posle');
  28  |     const caption = page.locator('#ba-podp');
  29  | 
  30  |     for (let i = 0; i < 5; i++) {
  31  |       await tabs.nth(i).click();
  32  |       await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true');
  33  | 
  34  |       await expect(beforeImg).toBeVisible();
  35  |       await expect(afterImg).toBeVisible();
  36  |       await expect(caption).not.toBeEmpty();
  37  | 
  38  |       if (i < 4) {
  39  |         await expect(tabs.nth(i + 1)).toHaveAttribute('aria-selected', 'false');
  40  |       }
  41  |     }
  42  |   });
  43  | 
  44  |   test('before/after slider should work with mouse', async ({ page }) => {
  45  |     const shtorka = page.locator('#shtorka');
  46  |     const ruchka = page.locator('.shtorka .ruchka');
  47  |     const rez = page.locator('.shtorka .rez');
  48  | 
  49  |     const box = await shtorka.boundingBox();
  50  |     if (!box) throw new Error('Shtorka not found');
  51  | 
  52  |     const centerX = box.x + box.width / 2;
  53  |     const centerY = box.y + box.height / 2;
  54  | 
  55  |     await page.mouse.move(centerX, centerY);
  56  |     await page.mouse.down();
  57  |     await page.mouse.move(centerX - 200, centerY);
  58  |     await page.mouse.up();
  59  | 
  60  |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  61  |     const xPercent = parseFloat(xValue);
> 62  |     expect(xPercent).toBeLessThan(50);
      |                      ^ Error: expect(received).toBeLessThan(expected)
  63  |     expect(xPercent).toBeGreaterThanOrEqual(4);
  64  | 
  65  |     await page.mouse.move(centerX, centerY);
  66  |     await page.mouse.down();
  67  |     await page.mouse.move(centerX + 200, centerY);
  68  |     await page.mouse.up();
  69  | 
  70  |     const xValue2 = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  71  |     const xPercent2 = parseFloat(xValue2);
  72  |     expect(xPercent2).toBeGreaterThan(50);
  73  |     expect(xPercent2).toBeLessThanOrEqual(96);
  74  |   });
  75  | 
  76  |   test('before/after slider should work with keyboard', async ({ page }) => {
  77  |     const ruchka = page.locator('.shtorka .ruchka');
  78  |     const shtorka = page.locator('#shtorka');
  79  | 
  80  |     await ruchka.focus();
  81  | 
  82  |     await page.keyboard.press('ArrowLeft');
  83  |     await page.keyboard.press('ArrowLeft');
  84  |     await page.keyboard.press('ArrowLeft');
  85  | 
  86  |     let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  87  |     let xPercent = parseFloat(xValue);
  88  |     expect(xPercent).toBeLessThan(50);
  89  | 
  90  |     await page.keyboard.press('ArrowRight');
  91  |     await page.keyboard.press('ArrowRight');
  92  |     await page.keyboard.press('ArrowRight');
  93  |     await page.keyboard.press('ArrowRight');
  94  |     await page.keyboard.press('ArrowRight');
  95  | 
  96  |     xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  97  |     xPercent = parseFloat(xValue);
  98  |     expect(xPercent).toBeGreaterThan(50);
  99  |   });
  100 | 
  101 |   test('slider should respect boundaries (4% - 96%)', async ({ page }) => {
  102 |     const shtorka = page.locator('#shtorka');
  103 |     const ruchka = page.locator('.shtorka .ruchka');
  104 | 
  105 |     await ruchka.focus();
  106 | 
  107 |     for (let i = 0; i < 20; i++) {
  108 |       await page.keyboard.press('ArrowLeft');
  109 |     }
  110 | 
  111 |     let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  112 |     let xPercent = parseFloat(xValue);
  113 |     expect(xPercent).toBeGreaterThanOrEqual(4);
  114 | 
  115 |     for (let i = 0; i < 20; i++) {
  116 |       await page.keyboard.press('ArrowRight');
  117 |     }
  118 | 
  119 |     xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  120 |     xPercent = parseFloat(xValue);
  121 |     expect(xPercent).toBeLessThanOrEqual(96);
  122 |   });
  123 | 
  124 |   test('should reset slider position when switching tabs', async ({ page }) => {
  125 |     const shtorka = page.locator('#shtorka');
  126 |     const tabs = page.locator('.vkl button');
  127 | 
  128 |     await tabs.first().click();
  129 |     const ruchka = page.locator('.shtorka .ruchka');
  130 |     await ruchka.focus();
  131 | 
  132 |     for (let i = 0; i < 10; i++) {
  133 |       await page.keyboard.press('ArrowRight');
  134 |     }
  135 | 
  136 |     let xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  137 |     let xPercent = parseFloat(xValue);
  138 |     expect(xPercent).toBeGreaterThan(50);
  139 | 
  140 |     await tabs.nth(1).click();
  141 | 
  142 |     xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  143 |     xPercent = parseFloat(xValue);
  144 |     expect(xPercent).toBe(50);
  145 |   });
  146 | 
  147 |   test('before/after images should change when switching tabs', async ({ page }) => {
  148 |     const tabs = page.locator('.vkl button');
  149 |     const beforeImg = page.locator('.shtorka .do');
  150 |     const afterImg = page.locator('.shtorka .posle');
  151 | 
  152 |     const initialBeforeSrc = await beforeImg.getAttribute('src');
  153 |     const initialAfterSrc = await afterImg.getAttribute('src');
  154 | 
  155 |     await tabs.nth(1).click();
  156 | 
  157 |     const newBeforeSrc = await beforeImg.getAttribute('src');
  158 |     const newAfterSrc = await afterImg.getAttribute('src');
  159 | 
  160 |     expect(newBeforeSrc).not.toBe(initialBeforeSrc);
  161 |     expect(newAfterSrc).not.toBe(initialAfterSrc);
  162 |   });
```