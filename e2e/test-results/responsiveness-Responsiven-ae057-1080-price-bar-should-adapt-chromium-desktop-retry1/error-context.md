# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsiveness.spec.ts >> Responsiveness: Desktop Large (1920x1080) >> price bar should adapt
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
        - generic [ref=e33]:
          - generic [ref=e34]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e37]: Вт–Сб 11:00–20:00
          - generic [ref=e41]: ул. 7 Ноября, 8к1
      - generic [ref=e45]:
        - img "Екатерина, мастер перманентного макияжа" [ref=e46]
        - paragraph [ref=e47]:
          - generic [ref=e48]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=e50]:
      - generic [ref=e51]:
        - generic [ref=e52]: 290 Br
        - text: брови или губы
      - generic [ref=e53]:
        - generic [ref=e54]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e55]:
        - generic [ref=e56]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e57]:
        - generic [ref=e58]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e60]:
      - generic [ref=e61]:
        - generic [ref=e62]:
          - paragraph [ref=e63]: Было / стало
          - heading [level=2] [ref=e64]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e65]: сами
        - paragraph [ref=e66]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e67]:
        - tab "Губы" [selected] [ref=e68] [cursor=pointer]
        - tab "Стрелки" [ref=e69] [cursor=pointer]
        - tab "Старая стрелка" [ref=e70] [cursor=pointer]
        - tab "Серые брови" [ref=e71] [cursor=pointer]
        - tab "Брови" [ref=e72] [cursor=pointer]
      - generic [ref=e73]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e74]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e75]'
        - generic [ref=e76]: Было
        - generic [ref=e77]: Стало
        - slider "Сравнить было и стало" [ref=e79]
      - paragraph [ref=e83]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e85]:
      - generic [ref=e86]:
        - generic [ref=e87]:
          - paragraph [ref=e88]: Зоны и цены
          - heading [level=2] [ref=e89]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e90]: одним сообщением
        - paragraph [ref=e91]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e92]:
        - article [ref=e93]:
          - 'img "Брови: работа Екатерины" [ref=e94]'
          - generic [ref=e95]:
            - generic [ref=e96]:
              - heading "Брови" [level=3] [ref=e97]
              - generic [ref=e98]: 290 Br
            - paragraph [ref=e99]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e100] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e101]
              - text: Добавить в запрос
        - article [ref=e102]:
          - 'img "Губы: работа Екатерины" [ref=e103]'
          - generic [ref=e104]:
            - generic [ref=e105]:
              - heading "Губы" [level=3] [ref=e106]
              - generic [ref=e107]: 290 Br
            - paragraph [ref=e108]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e109] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e110]
              - text: Добавить в запрос
        - article [ref=e111]:
          - 'img "Веки: работа Екатерины" [ref=e112]'
          - generic [ref=e113]:
            - generic [ref=e114]:
              - heading "Веки" [level=3] [ref=e115]
              - generic [ref=e116]: 190 Br
            - paragraph [ref=e117]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e118] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e119]
              - text: Добавить в запрос
        - article [ref=e120]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e121]'
          - generic [ref=e122]:
            - generic [ref=e123]:
              - heading "Исправить старый татуаж" [level=3] [ref=e124]
              - generic [ref=e125]: 260 Br
            - paragraph [ref=e126]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e127] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e128]
              - text: Добавить в запрос
        - article [ref=e129]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e130]'
          - generic [ref=e131]:
            - generic [ref=e132]:
              - heading "Удаление татуажа" [level=3] [ref=e133]
              - generic [ref=e134]: 80 Br
            - paragraph [ref=e135]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e136] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e137]
              - text: Добавить в запрос
        - article [ref=e138]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e139]'
          - generic [ref=e140]:
            - generic [ref=e141]:
              - heading "Ламинирование ресниц" [level=3] [ref=e142]
              - generic [ref=e143]: 60 Br
            - paragraph [ref=e144]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e145] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e146]
              - text: Добавить в запрос
      - generic [ref=e147]:
        - generic [ref=e148]:
          - heading "Ваш запрос" [level=3] [ref=e149]
          - generic [ref=e150]: 0 Br
          - paragraph [ref=e151]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e152]:
          - link "Отправить в WhatsApp" [ref=e153] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e156] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e160]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e163]:
      - figure [ref=e164]:
        - img "Перманент губ, крупный план" [ref=e165]
      - figure [ref=e166]:
        - img "Межресничка, крупный план" [ref=e167]
      - figure [ref=e168]:
        - img "Межресничка и ресницы, крупный план" [ref=e169]
      - figure [ref=e170]:
        - 'img "Стрелки и межресничка: три работы" [ref=e171]'
      - figure [ref=e172]:
        - img "Ламинирование ресниц" [ref=e173]
    - generic [ref=e175]:
      - figure [ref=e176]:
        - img "Екатерина в студии" [ref=e177]
      - generic [ref=e178]:
        - paragraph [ref=e179]: О мастере
        - heading [level=2] [ref=e180]:
          - text: Екатерина,
          - emphasis [ref=e181]: мастер-инструктор
        - paragraph [ref=e182]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e183]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e184]:
          - listitem [ref=e185]:
            - generic [ref=e188]: Бесплатная консультация и эскиз
          - listitem [ref=e189]:
            - generic [ref=e192]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e193]:
            - generic [ref=e196]: Трихопигментация
          - listitem [ref=e197]:
            - generic [ref=e202]: Подарочные сертификаты на любую услугу
          - listitem [ref=e203]:
            - generic [ref=e206]: Оплата картой или наличными
          - listitem [ref=e207]:
            - generic [ref=e212]: Парковка рядом, Wi-Fi в студии
    - generic [ref=e214]:
      - generic [ref=e215]:
        - generic [ref=e216]:
          - paragraph [ref=e217]: Отзывы
          - heading [level=2] [ref=e218]:
            - text: Что пишут
            - emphasis [ref=e219]: клиентки
        - generic [ref=e220]:
          - generic [ref=e221]: 4,7
          - generic [ref=e222]: 10 оценокна Яндекс Картах
      - generic [ref=e223]:
        - figure [ref=e224]:
          - generic "5 звёзд" [ref=e225]
          - paragraph [ref=e238]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=e239]: Анна, 2024
        - figure [ref=e240]:
          - generic "5 звёзд" [ref=e241]
          - paragraph [ref=e254]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=e255]: Мария, 2024
        - figure [ref=e256]:
          - generic "5 звёзд" [ref=e257]
          - paragraph [ref=e270]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=e271]: Елена, 2024
        - figure [ref=e272]:
          - generic "5 звёзд" [ref=e273]
          - paragraph [ref=e286]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=e287]: Ольга, 2023
    - generic [ref=e289]:
      - generic [ref=e290]:
        - generic [ref=e291]:
          - paragraph [ref=e292]: Обучение
          - heading [level=2] [ref=e296]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e297]: Научу
        - paragraph [ref=e298]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e299]:
        - article [ref=e300]:
          - heading "Перманент с нуля" [level=3] [ref=e301]
          - paragraph [ref=e302]: Индивидуально, около месяца
          - list [ref=e303]:
            - listitem [ref=e304]:
              - generic [ref=e307]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e308]:
              - generic [ref=e311]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e312]:
              - generic [ref=e315]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e316]:
              - generic [ref=e319]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e320]:
          - heading "Повышение по перманенту" [level=3] [ref=e321]
          - paragraph [ref=e322]: Для действующих мастеров
          - list [ref=e323]:
            - listitem [ref=e324]:
              - generic [ref=e327]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e328]:
              - generic [ref=e331]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e332]:
              - generic [ref=e335]: МК «Возрастная кожа»
            - listitem [ref=e336]:
              - generic [ref=e339]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e340]:
          - heading "Ламинирование и брови" [level=3] [ref=e341]
          - paragraph [ref=e342]: Дополнительный доход в прайс
          - list [ref=e343]:
            - listitem [ref=e344]:
              - generic [ref=e347]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e348]:
              - generic [ref=e351]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e352]:
              - generic [ref=e355]: МК по скорости и валикам
      - generic [ref=e356]:
        - generic [ref=e357]: Курсы от 450 Br
        - link "Узнать программу" [ref=e358] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e363]:
      - generic [ref=e364]:
        - paragraph [ref=e365]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e369]
        - list [ref=e370]:
          - listitem [ref=e371]:
            - generic [ref=e376]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e377]:
            - generic [ref=e382]: Рядом есть парковка
          - listitem [ref=e383]:
            - generic [ref=e387]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=e389] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e393]:
        - link "Telegram @katja_lami" [ref=e394] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e395]: Telegram
          - generic [ref=e399]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=e400] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e401]: WhatsApp
          - generic [ref=e404]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e405] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e406]: Viber
          - generic [ref=e409]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e410] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=e411]: Позвонить
          - generic [ref=e414]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=e415] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e416]: Instagram
          - generic [ref=e420]: "@ekarerina_bogatko_pm"
    - generic [ref=e422]:
      - generic [ref=e424]:
        - paragraph [ref=e425]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e426]
      - generic [ref=e427]:
        - group [ref=e428]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e429] [cursor=pointer]
        - group [ref=e431]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e432] [cursor=pointer]
        - group [ref=e434]:
          - generic "Консультация платная?" [ref=e435] [cursor=pointer]
        - group [ref=e437]:
          - generic "Где находится студия и когда работает?" [ref=e438] [cursor=pointer]
        - group [ref=e440]:
          - generic "Как записаться?" [ref=e441] [cursor=pointer]
        - group [ref=e443]:
          - generic "Есть ли обучение перманенту?" [ref=e444] [cursor=pointer]
  - contentinfo [ref=e446]:
    - generic [ref=e447]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e448] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e449]: EKATERINA BOGATKO
        - generic [ref=e450]: Перманентный макияж · Лида
      - paragraph [ref=e451]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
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