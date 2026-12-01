# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsiveness.spec.ts >> Responsiveness: Tablet Landscape (1024x768) >> training cards should adapt
- Location: tests\responsiveness.spec.ts:139:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 3
Received: 1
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
      - link "Записаться" [ref=e7] [cursor=pointer]:
        - /url: https://t.me/katja_lami
  - main [ref=e11]:
    - generic [ref=e13]:
      - generic [ref=e14]:
        - paragraph [ref=e15]: Перманентный макияж в Лиде
        - heading [level=1] [ref=e16]:
          - text: Брови, губы и стрелки, которые
          - emphasis [ref=e17]: не нужно рисовать
          - text: по утрам
        - paragraph [ref=e18]: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
        - generic [ref=e19]:
          - link "Записаться на консультацию" [ref=e20] [cursor=pointer]:
            - /url: https://t.me/katja_lami
          - link "Смотреть «было / стало»" [ref=e24] [cursor=pointer]:
            - /url: "#raboty"
        - generic [ref=e27]:
          - generic [ref=e28]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e31]: Вт–Сб 11:00–20:00
          - generic [ref=e35]: ул. 7 Ноября, 8к1
      - generic [ref=e39]:
        - img "Екатерина, мастер перманентного макияжа" [ref=e40]
        - paragraph [ref=e41]:
          - generic [ref=e42]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=e44]:
      - generic [ref=e45]:
        - generic [ref=e46]: 290 Br
        - text: брови или губы
      - generic [ref=e47]:
        - generic [ref=e48]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e49]:
        - generic [ref=e50]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e51]:
        - generic [ref=e52]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e54]:
      - generic [ref=e55]:
        - generic [ref=e56]:
          - paragraph [ref=e57]: Было / стало
          - heading [level=2] [ref=e58]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e59]: сами
        - paragraph [ref=e60]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e61]:
        - tab "Губы" [selected] [ref=e62] [cursor=pointer]
        - tab "Стрелки" [ref=e63] [cursor=pointer]
        - tab "Старая стрелка" [ref=e64] [cursor=pointer]
        - tab "Серые брови" [ref=e65] [cursor=pointer]
        - tab "Брови" [ref=e66] [cursor=pointer]
      - generic [ref=e67]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e68]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e69]'
        - generic [ref=e70]: Было
        - generic [ref=e71]: Стало
        - slider "Сравнить было и стало" [ref=e73]
      - paragraph [ref=e77]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e79]:
      - generic [ref=e80]:
        - generic [ref=e81]:
          - paragraph [ref=e82]: Зоны и цены
          - heading [level=2] [ref=e83]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e84]: одним сообщением
        - paragraph [ref=e85]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e86]:
        - article [ref=e87]:
          - 'img "Брови: работа Екатерины" [ref=e88]'
          - generic [ref=e89]:
            - generic [ref=e90]:
              - heading "Брови" [level=3] [ref=e91]
              - generic [ref=e92]: 290 Br
            - paragraph [ref=e93]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e94] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e95]
              - text: Добавить в запрос
        - article [ref=e96]:
          - 'img "Губы: работа Екатерины" [ref=e97]'
          - generic [ref=e98]:
            - generic [ref=e99]:
              - heading "Губы" [level=3] [ref=e100]
              - generic [ref=e101]: 290 Br
            - paragraph [ref=e102]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e103] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e104]
              - text: Добавить в запрос
        - article [ref=e105]:
          - 'img "Веки: работа Екатерины" [ref=e106]'
          - generic [ref=e107]:
            - generic [ref=e108]:
              - heading "Веки" [level=3] [ref=e109]
              - generic [ref=e110]: 190 Br
            - paragraph [ref=e111]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e112] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e113]
              - text: Добавить в запрос
        - article [ref=e114]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e115]'
          - generic [ref=e116]:
            - generic [ref=e117]:
              - heading "Исправить старый татуаж" [level=3] [ref=e118]
              - generic [ref=e119]: 260 Br
            - paragraph [ref=e120]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e121] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e122]
              - text: Добавить в запрос
        - article [ref=e123]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e124]'
          - generic [ref=e125]:
            - generic [ref=e126]:
              - heading "Удаление татуажа" [level=3] [ref=e127]
              - generic [ref=e128]: 80 Br
            - paragraph [ref=e129]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e130] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e131]
              - text: Добавить в запрос
        - article [ref=e132]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e133]'
          - generic [ref=e134]:
            - generic [ref=e135]:
              - heading "Ламинирование ресниц" [level=3] [ref=e136]
              - generic [ref=e137]: 60 Br
            - paragraph [ref=e138]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e139] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e140]
              - text: Добавить в запрос
      - generic [ref=e141]:
        - generic [ref=e142]:
          - heading "Ваш запрос" [level=3] [ref=e143]
          - generic [ref=e144]: 0 Br
          - paragraph [ref=e145]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e146]:
          - link "Отправить в WhatsApp" [ref=e147] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e150] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e154]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e157]:
      - figure [ref=e158]:
        - img "Перманент губ, крупный план" [ref=e159]
      - figure [ref=e160]:
        - img "Межресничка, крупный план" [ref=e161]
      - figure [ref=e162]:
        - img "Межресничка и ресницы, крупный план" [ref=e163]
      - figure [ref=e164]:
        - 'img "Стрелки и межресничка: три работы" [ref=e165]'
      - figure [ref=e166]:
        - img "Ламинирование ресниц" [ref=e167]
    - generic [ref=e169]:
      - figure [ref=e170]:
        - img "Екатерина в студии" [ref=e171]
      - generic [ref=e172]:
        - paragraph [ref=e173]: О мастере
        - heading [level=2] [ref=e174]:
          - text: Екатерина,
          - emphasis [ref=e175]: мастер-инструктор
        - paragraph [ref=e176]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e177]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e178]:
          - listitem [ref=e179]:
            - generic [ref=e182]: Бесплатная консультация и эскиз
          - listitem [ref=e183]:
            - generic [ref=e186]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e187]:
            - generic [ref=e190]: Трихопигментация
          - listitem [ref=e191]:
            - generic [ref=e196]: Подарочные сертификаты на любую услугу
          - listitem [ref=e197]:
            - generic [ref=e200]: Оплата картой или наличными
          - listitem [ref=e201]:
            - generic [ref=e206]: Парковка рядом, Wi-Fi в студии
    - generic [ref=e208]:
      - generic [ref=e209]:
        - generic [ref=e210]:
          - paragraph [ref=e211]: Отзывы
          - heading [level=2] [ref=e212]:
            - text: Что пишут
            - emphasis [ref=e213]: клиентки
        - generic [ref=e214]:
          - generic [ref=e215]: 4,7
          - generic [ref=e216]: 10 оценокна Яндекс Картах
      - generic [ref=e217]:
        - figure [ref=e218]:
          - generic "5 звёзд" [ref=e219]
          - paragraph [ref=e232]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=e233]: Анна, 2024
        - figure [ref=e234]:
          - generic "5 звёзд" [ref=e235]
          - paragraph [ref=e248]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=e249]: Мария, 2024
        - figure [ref=e250]:
          - generic "5 звёзд" [ref=e251]
          - paragraph [ref=e264]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=e265]: Елена, 2024
        - figure [ref=e266]:
          - generic "5 звёзд" [ref=e267]
          - paragraph [ref=e280]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=e281]: Ольга, 2023
    - generic [ref=e283]:
      - generic [ref=e284]:
        - generic [ref=e285]:
          - paragraph [ref=e286]: Обучение
          - heading [level=2] [ref=e290]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e291]: Научу
        - paragraph [ref=e292]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e293]:
        - article [ref=e294]:
          - heading "Перманент с нуля" [level=3] [ref=e295]
          - paragraph [ref=e296]: Индивидуально, около месяца
          - list [ref=e297]:
            - listitem [ref=e298]:
              - generic [ref=e301]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e302]:
              - generic [ref=e305]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e306]:
              - generic [ref=e309]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e310]:
              - generic [ref=e313]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e314]:
          - heading "Повышение по перманенту" [level=3] [ref=e315]
          - paragraph [ref=e316]: Для действующих мастеров
          - list [ref=e317]:
            - listitem [ref=e318]:
              - generic [ref=e321]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e322]:
              - generic [ref=e325]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e326]:
              - generic [ref=e329]: МК «Возрастная кожа»
            - listitem [ref=e330]:
              - generic [ref=e333]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e334]:
          - heading "Ламинирование и брови" [level=3] [ref=e335]
          - paragraph [ref=e336]: Дополнительный доход в прайс
          - list [ref=e337]:
            - listitem [ref=e338]:
              - generic [ref=e341]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e342]:
              - generic [ref=e345]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e346]:
              - generic [ref=e349]: МК по скорости и валикам
      - generic [ref=e350]:
        - generic [ref=e351]: Курсы от 450 Br
        - link "Узнать программу" [ref=e352] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e357]:
      - generic [ref=e358]:
        - paragraph [ref=e359]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e363]
        - list [ref=e364]:
          - listitem [ref=e365]:
            - generic [ref=e370]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e371]:
            - generic [ref=e376]: Рядом есть парковка
          - listitem [ref=e377]:
            - generic [ref=e381]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=e383] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e387]:
        - link "Telegram @katja_lami" [ref=e388] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e389]: Telegram
          - generic [ref=e393]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=e394] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e395]: WhatsApp
          - generic [ref=e398]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e399] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e400]: Viber
          - generic [ref=e403]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e404] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=e405]: Позвонить
          - generic [ref=e408]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=e409] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e410]: Instagram
          - generic [ref=e414]: "@ekarerina_bogatko_pm"
    - generic [ref=e416]:
      - generic [ref=e418]:
        - paragraph [ref=e419]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e420]
      - generic [ref=e421]:
        - group [ref=e422]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e423] [cursor=pointer]
        - group [ref=e425]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e426] [cursor=pointer]
        - group [ref=e428]:
          - generic "Консультация платная?" [ref=e429] [cursor=pointer]
        - group [ref=e431]:
          - generic "Где находится студия и когда работает?" [ref=e432] [cursor=pointer]
        - group [ref=e434]:
          - generic "Как записаться?" [ref=e435] [cursor=pointer]
        - group [ref=e437]:
          - generic "Есть ли обучение перманенту?" [ref=e438] [cursor=pointer]
  - contentinfo [ref=e440]:
    - generic [ref=e441]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e442] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e443]: EKATERINA BOGATKO
        - generic [ref=e444]: Перманентный макияж · Лида
      - paragraph [ref=e445]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
```

# Test source

```ts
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
> 145 |         expect(columns.split(' ').length).toBe(3);
      |                                           ^ Error: expect(received).toBe(expected) // Object.is equality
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
  202 |         for (let i = 0; i < count; i++) {
  203 |           const btn = buttons.nth(i);
  204 |           const box = await btn.boundingBox();
  205 |           if (box) {
  206 |             expect(box.height).toBeGreaterThanOrEqual(44);
  207 |             expect(box.width).toBeGreaterThanOrEqual(44);
  208 |           }
  209 |         }
  210 |       }
  211 |     });
  212 |   });
  213 | }
  214 | 
  215 | test.describe('Cross-viewport consistency', () => {
  216 |   test('portfolio slider should work on all viewports', async ({ page }) => {
  217 |     for (const viewport of viewports) {
  218 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  219 |       await page.goto('/');
  220 |       await page.waitForLoadState('networkidle');
  221 | 
  222 |       const shtorka = page.locator('#shtorka');
  223 |       const ruchka = page.locator('.ruchka');
  224 | 
  225 |       await ruchka.focus();
  226 |       await page.keyboard.press('ArrowRight');
  227 |       await page.keyboard.press('ArrowRight');
  228 | 
  229 |       const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  230 |       const xPercent = parseFloat(xValue);
  231 |       expect(xPercent).toBeGreaterThan(50);
  232 |     }
  233 |   });
  234 | 
  235 |   test('calculator should work on all viewports', async ({ page }) => {
  236 |     for (const viewport of viewports) {
  237 |       await page.setViewportSize({ width: viewport.width, height: viewport.height });
  238 |       await page.goto('/');
  239 |       await page.waitForLoadState('networkidle');
  240 | 
  241 |       await page.locator('.zona input[data-imya="Брови"]').check();
  242 |       await expect(page.locator('#itog')).toContainText('от 290 Br');
  243 | 
  244 |       await page.locator('.zona input[data-imya="Губы"]').check();
  245 |       await expect(page.locator('#itog')).toContainText('от 580 Br');
```