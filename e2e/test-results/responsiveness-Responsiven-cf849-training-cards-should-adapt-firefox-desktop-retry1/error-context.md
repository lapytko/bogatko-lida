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
        - generic [ref=e28]:
          - generic [ref=e29]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e32]: Вт–Сб 11:00–20:00
          - generic [ref=e36]: ул. 7 Ноября, 8к1
      - generic [ref=e40]:
        - img "Екатерина, мастер перманентного макияжа" [ref=e41]
        - paragraph [ref=e42]:
          - generic [ref=e43]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=e45]:
      - generic [ref=e46]:
        - generic [ref=e47]: 290 Br
        - text: брови или губы
      - generic [ref=e48]:
        - generic [ref=e49]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e50]:
        - generic [ref=e51]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e52]:
        - generic [ref=e53]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e55]:
      - generic [ref=e56]:
        - generic [ref=e57]:
          - paragraph [ref=e58]: Было / стало
          - heading [level=2] [ref=e59]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e60]: сами
        - paragraph [ref=e61]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e62]:
        - tab "Губы" [selected] [ref=e63] [cursor=pointer]
        - tab "Стрелки" [ref=e64] [cursor=pointer]
        - tab "Старая стрелка" [ref=e65] [cursor=pointer]
        - tab "Серые брови" [ref=e66] [cursor=pointer]
        - tab "Брови" [ref=e67] [cursor=pointer]
      - generic [ref=e68]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e69]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e70]'
        - generic [ref=e71]: Было
        - generic [ref=e72]: Стало
        - slider "Сравнить было и стало" [ref=e74]
      - paragraph [ref=e79]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e81]:
      - generic [ref=e82]:
        - generic [ref=e83]:
          - paragraph [ref=e84]: Зоны и цены
          - heading [level=2] [ref=e85]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e86]: одним сообщением
        - paragraph [ref=e87]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e88]:
        - article [ref=e89]:
          - 'img "Брови: работа Екатерины" [ref=e90]'
          - generic [ref=e91]:
            - generic [ref=e92]:
              - heading "Брови" [level=3] [ref=e93]
              - generic [ref=e94]: 290 Br
            - paragraph [ref=e95]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e96] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e97]
              - text: Добавить в запрос
        - article [ref=e98]:
          - 'img "Губы: работа Екатерины" [ref=e99]'
          - generic [ref=e100]:
            - generic [ref=e101]:
              - heading "Губы" [level=3] [ref=e102]
              - generic [ref=e103]: 290 Br
            - paragraph [ref=e104]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e105] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e106]
              - text: Добавить в запрос
        - article [ref=e107]:
          - 'img "Веки: работа Екатерины" [ref=e108]'
          - generic [ref=e109]:
            - generic [ref=e110]:
              - heading "Веки" [level=3] [ref=e111]
              - generic [ref=e112]: 190 Br
            - paragraph [ref=e113]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e114] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e115]
              - text: Добавить в запрос
        - article [ref=e116]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e117]'
          - generic [ref=e118]:
            - generic [ref=e119]:
              - heading "Исправить старый татуаж" [level=3] [ref=e120]
              - generic [ref=e121]: 260 Br
            - paragraph [ref=e122]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e123] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e124]
              - text: Добавить в запрос
        - article [ref=e125]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e126]'
          - generic [ref=e127]:
            - generic [ref=e128]:
              - heading "Удаление татуажа" [level=3] [ref=e129]
              - generic [ref=e130]: 80 Br
            - paragraph [ref=e131]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e132] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e133]
              - text: Добавить в запрос
        - article [ref=e134]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e135]'
          - generic [ref=e136]:
            - generic [ref=e137]:
              - heading "Ламинирование ресниц" [level=3] [ref=e138]
              - generic [ref=e139]: 60 Br
            - paragraph [ref=e140]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e141] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e142]
              - text: Добавить в запрос
      - generic [ref=e143]:
        - generic [ref=e144]:
          - heading "Ваш запрос" [level=3] [ref=e145]
          - generic [ref=e146]: 0 Br
          - paragraph [ref=e147]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e148]:
          - link "Отправить в WhatsApp" [ref=e149] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e152] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e156]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e159]:
      - figure [ref=e160]:
        - img "Перманент губ, крупный план" [ref=e161]
      - figure [ref=e162]:
        - img "Межресничка, крупный план" [ref=e163]
      - figure [ref=e164]:
        - img "Межресничка и ресницы, крупный план" [ref=e165]
      - figure [ref=e166]:
        - 'img "Стрелки и межресничка: три работы" [ref=e167]'
      - figure [ref=e168]:
        - img "Ламинирование ресниц" [ref=e169]
    - generic [ref=e171]:
      - figure [ref=e172]:
        - img "Екатерина в студии" [ref=e173]
      - generic [ref=e174]:
        - paragraph [ref=e175]: О мастере
        - heading [level=2] [ref=e176]:
          - text: Екатерина,
          - emphasis [ref=e177]: мастер-инструктор
        - paragraph [ref=e178]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e179]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e180]:
          - listitem [ref=e181]:
            - generic [ref=e185]: Бесплатная консультация и эскиз
          - listitem [ref=e186]:
            - generic [ref=e189]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e190]:
            - generic [ref=e193]: Трихопигментация
          - listitem [ref=e194]:
            - generic [ref=e200]: Подарочные сертификаты на любую услугу
          - listitem [ref=e201]:
            - generic [ref=e205]: Оплата картой или наличными
          - listitem [ref=e206]:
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
          - heading [level=2] [ref=e297]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e298]: Научу
        - paragraph [ref=e299]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e300]:
        - article [ref=e301]:
          - heading "Перманент с нуля" [level=3] [ref=e302]
          - paragraph [ref=e303]: Индивидуально, около месяца
          - list [ref=e304]:
            - listitem [ref=e305]:
              - generic [ref=e308]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e309]:
              - generic [ref=e312]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e313]:
              - generic [ref=e316]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e317]:
              - generic [ref=e320]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e321]:
          - heading "Повышение по перманенту" [level=3] [ref=e322]
          - paragraph [ref=e323]: Для действующих мастеров
          - list [ref=e324]:
            - listitem [ref=e325]:
              - generic [ref=e328]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e329]:
              - generic [ref=e332]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e333]:
              - generic [ref=e336]: МК «Возрастная кожа»
            - listitem [ref=e337]:
              - generic [ref=e340]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e341]:
          - heading "Ламинирование и брови" [level=3] [ref=e342]
          - paragraph [ref=e343]: Дополнительный доход в прайс
          - list [ref=e344]:
            - listitem [ref=e345]:
              - generic [ref=e348]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e349]:
              - generic [ref=e352]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e353]:
              - generic [ref=e356]: МК по скорости и валикам
      - generic [ref=e357]:
        - generic [ref=e358]: Курсы от 450 Br
        - link "Узнать программу" [ref=e359] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e364]:
      - generic [ref=e365]:
        - paragraph [ref=e366]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e370]
        - list [ref=e371]:
          - listitem [ref=e372]:
            - generic [ref=e381]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e382]:
            - generic [ref=e388]: Рядом есть парковка
          - listitem [ref=e389]:
            - generic [ref=e393]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=e395] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e399]:
        - link "Telegram @katja_lami" [ref=e400] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e401]: Telegram
          - generic [ref=e405]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=e406] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e407]: WhatsApp
          - generic [ref=e410]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e411] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e412]: Viber
          - generic [ref=e415]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e416] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=e417]: Позвонить
          - generic [ref=e420]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=e421] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e422]: Instagram
          - generic [ref=e427]: "@ekarerina_bogatko_pm"
    - generic [ref=e429]:
      - generic [ref=e431]:
        - paragraph [ref=e432]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e433]
      - generic [ref=e434]:
        - group [ref=e435]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e436] [cursor=pointer]
        - group [ref=e440]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e441] [cursor=pointer]
        - group [ref=e445]:
          - generic "Консультация платная?" [ref=e446] [cursor=pointer]
        - group [ref=e450]:
          - generic "Где находится студия и когда работает?" [ref=e451] [cursor=pointer]
        - group [ref=e455]:
          - generic "Как записаться?" [ref=e456] [cursor=pointer]
        - group [ref=e460]:
          - generic "Есть ли обучение перманенту?" [ref=e461] [cursor=pointer]
  - contentinfo [ref=e465]:
    - generic [ref=e466]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e467] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e468]: EKATERINA BOGATKO
        - generic [ref=e469]: Перманентный макияж · Лида
      - paragraph [ref=e470]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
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