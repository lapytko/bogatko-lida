# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsiveness.spec.ts >> Responsiveness: Mobile Medium (393x852) >> services grid should adapt
- Location: tests\responsiveness.spec.ts:86:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "1fr"
Received: "361px"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e4] [cursor=pointer]:
      - /url: "#"
      - generic [ref=e5]: EKATERINA BOGATKO
      - generic [ref=e6]: Перманентный макияж · Лида
  - main [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - paragraph [ref=e11]: Перманентный макияж в Лиде
        - heading [level=1] [ref=e12]:
          - text: Брови, губы и стрелки, которые
          - emphasis [ref=e13]: не нужно рисовать
          - text: по утрам
        - paragraph [ref=e14]: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
        - generic [ref=e15]:
          - link "Записаться на консультацию" [ref=e16] [cursor=pointer]:
            - /url: https://t.me/katja_lami
          - link "Смотреть «было / стало»" [ref=e20] [cursor=pointer]:
            - /url: "#raboty"
        - generic [ref=e23]:
          - generic [ref=e24]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e27]: Вт–Сб 11:00–20:00
          - generic [ref=e31]: ул. 7 Ноября, 8к1
      - img "Екатерина, мастер перманентного макияжа" [ref=e36]
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e40]: 290 Br
        - text: брови или губы
      - generic [ref=e41]:
        - generic [ref=e42]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e43]:
        - generic [ref=e44]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e45]:
        - generic [ref=e46]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e48]:
      - generic [ref=e49]:
        - generic [ref=e50]:
          - paragraph [ref=e51]: Было / стало
          - heading [level=2] [ref=e52]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e53]: сами
        - paragraph [ref=e54]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e55]:
        - tab "Губы" [selected] [ref=e56] [cursor=pointer]
        - tab "Стрелки" [ref=e57] [cursor=pointer]
        - tab "Старая стрелка" [ref=e58] [cursor=pointer]
        - tab "Серые брови" [ref=e59] [cursor=pointer]
        - tab "Брови" [ref=e60] [cursor=pointer]
      - generic [ref=e61]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e62]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e63]'
        - generic [ref=e64]: Было
        - generic [ref=e65]: Стало
        - slider "Сравнить было и стало" [ref=e67]
      - paragraph [ref=e71]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e73]:
      - generic [ref=e74]:
        - generic [ref=e75]:
          - paragraph [ref=e76]: Зоны и цены
          - heading [level=2] [ref=e77]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e78]: одним сообщением
        - paragraph [ref=e79]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e80]:
        - article [ref=e81]:
          - 'img "Брови: работа Екатерины" [ref=e82]'
          - generic [ref=e83]:
            - generic [ref=e84]:
              - heading "Брови" [level=3] [ref=e85]
              - generic [ref=e86]: 290 Br
            - paragraph [ref=e87]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e88] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e89]
              - text: Добавить в запрос
        - article [ref=e90]:
          - 'img "Губы: работа Екатерины" [ref=e91]'
          - generic [ref=e92]:
            - generic [ref=e93]:
              - heading "Губы" [level=3] [ref=e94]
              - generic [ref=e95]: 290 Br
            - paragraph [ref=e96]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e97] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e98]
              - text: Добавить в запрос
        - article [ref=e99]:
          - 'img "Веки: работа Екатерины" [ref=e100]'
          - generic [ref=e101]:
            - generic [ref=e102]:
              - heading "Веки" [level=3] [ref=e103]
              - generic [ref=e104]: 190 Br
            - paragraph [ref=e105]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e106] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e107]
              - text: Добавить в запрос
        - article [ref=e108]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e109]'
          - generic [ref=e110]:
            - generic [ref=e111]:
              - heading "Исправить старый татуаж" [level=3] [ref=e112]
              - generic [ref=e113]: 260 Br
            - paragraph [ref=e114]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e115] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e116]
              - text: Добавить в запрос
        - article [ref=e117]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e118]'
          - generic [ref=e119]:
            - generic [ref=e120]:
              - heading "Удаление татуажа" [level=3] [ref=e121]
              - generic [ref=e122]: 80 Br
            - paragraph [ref=e123]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e124] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e125]
              - text: Добавить в запрос
        - article [ref=e126]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e127]'
          - generic [ref=e128]:
            - generic [ref=e129]:
              - heading "Ламинирование ресниц" [level=3] [ref=e130]
              - generic [ref=e131]: 60 Br
            - paragraph [ref=e132]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e133] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e134]
              - text: Добавить в запрос
      - generic [ref=e135]:
        - generic [ref=e136]:
          - heading "Ваш запрос" [level=3] [ref=e137]
          - generic [ref=e138]: 0 Br
          - paragraph [ref=e139]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e140]:
          - link "Отправить в WhatsApp" [ref=e141] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e144] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e148]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e151]:
      - figure [ref=e152]:
        - img "Перманент губ, крупный план" [ref=e153]
      - figure [ref=e154]:
        - img "Межресничка, крупный план" [ref=e155]
      - figure [ref=e156]:
        - img "Межресничка и ресницы, крупный план" [ref=e157]
      - figure [ref=e158]:
        - 'img "Стрелки и межресничка: три работы" [ref=e159]'
      - figure [ref=e160]:
        - img "Ламинирование ресниц" [ref=e161]
    - generic [ref=e163]:
      - figure [ref=e164]:
        - img "Екатерина в студии" [ref=e165]
      - generic [ref=e166]:
        - paragraph [ref=e167]: О мастере
        - heading [level=2] [ref=e168]:
          - text: Екатерина,
          - emphasis [ref=e169]: мастер-инструктор
        - paragraph [ref=e170]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e171]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e172]:
          - listitem [ref=e173]:
            - generic [ref=e176]: Бесплатная консультация и эскиз
          - listitem [ref=e177]:
            - generic [ref=e180]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e181]:
            - generic [ref=e184]: Трихопигментация
          - listitem [ref=e185]:
            - generic [ref=e190]: Подарочные сертификаты на любую услугу
          - listitem [ref=e191]:
            - generic [ref=e194]: Оплата картой или наличными
          - listitem [ref=e195]:
            - generic [ref=e200]: Парковка рядом, Wi-Fi в студии
    - generic [ref=e202]:
      - generic [ref=e203]:
        - generic [ref=e204]:
          - paragraph [ref=e205]: Отзывы
          - heading [level=2] [ref=e206]:
            - text: Что пишут
            - emphasis [ref=e207]: клиентки
        - generic [ref=e208]:
          - generic [ref=e209]: 4,7
          - generic [ref=e210]: 10 оценокна Яндекс Картах
      - generic [ref=e211]:
        - figure [ref=e212]:
          - generic "5 звёзд" [ref=e213]
          - paragraph [ref=e226]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=e227]: Анна, 2024
        - figure [ref=e228]:
          - generic "5 звёзд" [ref=e229]
          - paragraph [ref=e242]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=e243]: Мария, 2024
        - figure [ref=e244]:
          - generic "5 звёзд" [ref=e245]
          - paragraph [ref=e258]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=e259]: Елена, 2024
        - figure [ref=e260]:
          - generic "5 звёзд" [ref=e261]
          - paragraph [ref=e274]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=e275]: Ольга, 2023
    - generic [ref=e277]:
      - generic [ref=e278]:
        - generic [ref=e279]:
          - paragraph [ref=e280]: Обучение
          - heading [level=2] [ref=e284]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e285]: Научу
        - paragraph [ref=e286]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e287]:
        - article [ref=e288]:
          - heading "Перманент с нуля" [level=3] [ref=e289]
          - paragraph [ref=e290]: Индивидуально, около месяца
          - list [ref=e291]:
            - listitem [ref=e292]:
              - generic [ref=e295]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e296]:
              - generic [ref=e299]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e300]:
              - generic [ref=e303]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e304]:
              - generic [ref=e307]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e308]:
          - heading "Повышение по перманенту" [level=3] [ref=e309]
          - paragraph [ref=e310]: Для действующих мастеров
          - list [ref=e311]:
            - listitem [ref=e312]:
              - generic [ref=e315]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e316]:
              - generic [ref=e319]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e320]:
              - generic [ref=e323]: МК «Возрастная кожа»
            - listitem [ref=e324]:
              - generic [ref=e327]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e328]:
          - heading "Ламинирование и брови" [level=3] [ref=e329]
          - paragraph [ref=e330]: Дополнительный доход в прайс
          - list [ref=e331]:
            - listitem [ref=e332]:
              - generic [ref=e335]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e336]:
              - generic [ref=e339]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e340]:
              - generic [ref=e343]: МК по скорости и валикам
      - generic [ref=e344]:
        - generic [ref=e345]: Курсы от 450 Br
        - link "Узнать программу" [ref=e346] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e351]:
      - generic [ref=e352]:
        - paragraph [ref=e353]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e357]
        - list [ref=e358]:
          - listitem [ref=e359]:
            - generic [ref=e364]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e365]:
            - generic [ref=e370]: Рядом есть парковка
          - listitem [ref=e371]:
            - generic [ref=e375]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=e377] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e381]:
        - link "Telegram @katja_lami" [ref=e382] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e383]: Telegram
          - generic [ref=e387]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=e388] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e389]: WhatsApp
          - generic [ref=e392]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e393] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e394]: Viber
          - generic [ref=e397]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e398] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=e399]: Позвонить
          - generic [ref=e402]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=e403] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e404]: Instagram
          - generic [ref=e408]: "@ekarerina_bogatko_pm"
    - generic [ref=e410]:
      - generic [ref=e412]:
        - paragraph [ref=e413]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e414]
      - generic [ref=e415]:
        - group [ref=e416]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e417] [cursor=pointer]
        - group [ref=e419]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e420] [cursor=pointer]
        - group [ref=e422]:
          - generic "Консультация платная?" [ref=e423] [cursor=pointer]
        - group [ref=e425]:
          - generic "Где находится студия и когда работает?" [ref=e426] [cursor=pointer]
        - group [ref=e428]:
          - generic "Как записаться?" [ref=e429] [cursor=pointer]
        - group [ref=e431]:
          - generic "Есть ли обучение перманенту?" [ref=e432] [cursor=pointer]
  - contentinfo [ref=e434]:
    - generic [ref=e435]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e436] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e437]: EKATERINA BOGATKO
        - generic [ref=e438]: Перманентный макияж · Лида
      - paragraph [ref=e439]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
  - link "Записаться на консультацию" [ref=e441] [cursor=pointer]:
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
> 101 |         expect(columns).toBe('1fr');
      |                         ^ Error: expect(received).toBe(expected) // Object.is equality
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
  169 |       const summary = faq.first().locator('summary');
  170 |       await expect(summary).toBeVisible();
  171 | 
  172 |       const fontSize = await summary.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
  173 |       expect(fontSize).toBeGreaterThanOrEqual(18);
  174 |     });
  175 | 
  176 |     test('footer should be visible', async ({ page }) => {
  177 |       const footer = page.locator('footer.podval');
  178 |       await expect(footer).toBeVisible();
  179 | 
  180 |       const copyright = footer.locator('.melko.mut');
  181 |       await expect(copyright).toBeVisible();
  182 |     });
  183 | 
  184 |     test('all images should be visible', async ({ page }) => {
  185 |       const images = page.locator('img');
  186 |       const count = await images.count();
  187 | 
  188 |       for (let i = 0; i < count; i++) {
  189 |         const img = images.nth(i);
  190 |         if (await img.isVisible()) {
  191 |           const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
  192 |           expect(naturalWidth).toBeGreaterThan(0);
  193 |         }
  194 |       }
  195 |     });
  196 | 
  197 |     test('buttons should be touch-friendly on mobile', async ({ page }) => {
  198 |       if (viewport.width < 768) {
  199 |         const buttons = page.locator('button, .btn, a[role="button"]');
  200 |         const count = await buttons.count();
  201 | 
```