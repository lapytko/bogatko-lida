# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-regression.spec.ts >> Visual Regression: tablet-768 >> FAQ section screenshot
- Location: tests\visual-regression.spec.ts:162:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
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
        - generic [ref=e24]:
          - generic [ref=e25]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e28]: Вт–Сб 11:00–20:00
          - generic [ref=e32]: ул. 7 Ноября, 8к1
      - img "Екатерина, мастер перманентного макияжа" [ref=e37]
    - generic [ref=e39]:
      - generic [ref=e40]:
        - generic [ref=e41]: 290 Br
        - text: брови или губы
      - generic [ref=e42]:
        - generic [ref=e43]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e44]:
        - generic [ref=e45]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e46]:
        - generic [ref=e47]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e49]:
      - generic [ref=e50]:
        - generic [ref=e51]:
          - paragraph [ref=e52]: Было / стало
          - heading [level=2] [ref=e53]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e54]: сами
        - paragraph [ref=e55]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e56]:
        - tab "Губы" [selected] [ref=e57] [cursor=pointer]
        - tab "Стрелки" [ref=e58] [cursor=pointer]
        - tab "Старая стрелка" [ref=e59] [cursor=pointer]
        - tab "Серые брови" [ref=e60] [cursor=pointer]
        - tab "Брови" [ref=e61] [cursor=pointer]
      - generic [ref=e62]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=e63]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=e64]'
        - generic [ref=e65]: Было
        - generic [ref=e66]: Стало
        - slider "Сравнить было и стало" [ref=e68]
      - paragraph [ref=e73]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=e75]:
      - generic [ref=e76]:
        - generic [ref=e77]:
          - paragraph [ref=e78]: Зоны и цены
          - heading [level=2] [ref=e79]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e80]: одним сообщением
        - paragraph [ref=e81]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e82]:
        - article [ref=e83]:
          - 'img "Брови: работа Екатерины" [ref=e84]'
          - generic [ref=e85]:
            - generic [ref=e86]:
              - heading "Брови" [level=3] [ref=e87]
              - generic [ref=e88]: 290 Br
            - paragraph [ref=e89]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=e90] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e91]
              - text: Добавить в запрос
        - article [ref=e92]:
          - 'img "Губы: работа Екатерины" [ref=e93]'
          - generic [ref=e94]:
            - generic [ref=e95]:
              - heading "Губы" [level=3] [ref=e96]
              - generic [ref=e97]: 290 Br
            - paragraph [ref=e98]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=e99] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e100]
              - text: Добавить в запрос
        - article [ref=e101]:
          - 'img "Веки: работа Екатерины" [ref=e102]'
          - generic [ref=e103]:
            - generic [ref=e104]:
              - heading "Веки" [level=3] [ref=e105]
              - generic [ref=e106]: 190 Br
            - paragraph [ref=e107]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=e108] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e109]
              - text: Добавить в запрос
        - article [ref=e110]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e111]'
          - generic [ref=e112]:
            - generic [ref=e113]:
              - heading "Исправить старый татуаж" [level=3] [ref=e114]
              - generic [ref=e115]: 260 Br
            - paragraph [ref=e116]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=e117] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e118]
              - text: Добавить в запрос
        - article [ref=e119]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e120]'
          - generic [ref=e121]:
            - generic [ref=e122]:
              - heading "Удаление татуажа" [level=3] [ref=e123]
              - generic [ref=e124]: 80 Br
            - paragraph [ref=e125]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=e126] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e127]
              - text: Добавить в запрос
        - article [ref=e128]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e129]'
          - generic [ref=e130]:
            - generic [ref=e131]:
              - heading "Ламинирование ресниц" [level=3] [ref=e132]
              - generic [ref=e133]: 60 Br
            - paragraph [ref=e134]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=e135] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e136]
              - text: Добавить в запрос
      - generic [ref=e137]:
        - generic [ref=e138]:
          - heading "Ваш запрос" [level=3] [ref=e139]
          - generic [ref=e140]: 0 Br
          - paragraph [ref=e141]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=e142]:
          - link "Отправить в WhatsApp" [ref=e143] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=e146] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=e150]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e153]:
      - figure [ref=e154]:
        - img "Перманент губ, крупный план" [ref=e155]
      - figure [ref=e156]:
        - img "Межресничка, крупный план" [ref=e157]
      - figure [ref=e158]:
        - img "Межресничка и ресницы, крупный план" [ref=e159]
      - figure [ref=e160]:
        - 'img "Стрелки и межресничка: три работы" [ref=e161]'
      - figure [ref=e162]:
        - img "Ламинирование ресниц" [ref=e163]
    - generic [ref=e165]:
      - figure [ref=e166]:
        - img "Екатерина в студии" [ref=e167]
      - generic [ref=e168]:
        - paragraph [ref=e169]: О мастере
        - heading [level=2] [ref=e170]:
          - text: Екатерина,
          - emphasis [ref=e171]: мастер-инструктор
        - paragraph [ref=e172]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e173]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e174]:
          - listitem [ref=e175]:
            - generic [ref=e179]: Бесплатная консультация и эскиз
          - listitem [ref=e180]:
            - generic [ref=e183]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e184]:
            - generic [ref=e187]: Трихопигментация
          - listitem [ref=e188]:
            - generic [ref=e194]: Подарочные сертификаты на любую услугу
          - listitem [ref=e195]:
            - generic [ref=e199]: Оплата картой или наличными
          - listitem [ref=e200]:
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
          - heading [level=2] [ref=e291]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=e292]: Научу
        - paragraph [ref=e293]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=e294]:
        - article [ref=e295]:
          - heading "Перманент с нуля" [level=3] [ref=e296]
          - paragraph [ref=e297]: Индивидуально, около месяца
          - list [ref=e298]:
            - listitem [ref=e299]:
              - generic [ref=e302]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=e303]:
              - generic [ref=e306]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=e307]:
              - generic [ref=e310]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=e311]:
              - generic [ref=e314]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=e315]:
          - heading "Повышение по перманенту" [level=3] [ref=e316]
          - paragraph [ref=e317]: Для действующих мастеров
          - list [ref=e318]:
            - listitem [ref=e319]:
              - generic [ref=e322]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=e323]:
              - generic [ref=e326]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=e327]:
              - generic [ref=e330]: МК «Возрастная кожа»
            - listitem [ref=e331]:
              - generic [ref=e334]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=e335]:
          - heading "Ламинирование и брови" [level=3] [ref=e336]
          - paragraph [ref=e337]: Дополнительный доход в прайс
          - list [ref=e338]:
            - listitem [ref=e339]:
              - generic [ref=e342]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=e343]:
              - generic [ref=e346]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=e347]:
              - generic [ref=e350]: МК по скорости и валикам
      - generic [ref=e351]:
        - generic [ref=e352]: Курсы от 450 Br
        - link "Узнать программу" [ref=e353] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=e358]:
      - generic [ref=e359]:
        - paragraph [ref=e360]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e364]
        - list [ref=e365]:
          - listitem [ref=e366]:
            - generic [ref=e375]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e376]:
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
          - generic [ref=e421]: "@ekarerina_bogatko_pm"
    - generic [ref=e423]:
      - generic [ref=e425]:
        - paragraph [ref=e426]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e427]
      - generic [ref=e428]:
        - group [ref=e429]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e430] [cursor=pointer]
        - group [ref=e434]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e435] [cursor=pointer]
        - group [ref=e439]:
          - generic "Консультация платная?" [ref=e440] [cursor=pointer]
        - group [ref=e444]:
          - generic "Где находится студия и когда работает?" [ref=e445] [cursor=pointer]
        - group [ref=e449]:
          - generic "Как записаться?" [ref=e450] [cursor=pointer]
        - group [ref=e454]:
          - generic "Есть ли обучение перманенту?" [ref=e455] [cursor=pointer]
  - contentinfo [ref=e459]:
    - generic [ref=e460]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=e461] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e462]: EKATERINA BOGATKO
        - generic [ref=e463]: Перманентный макияж · Лида
      - paragraph [ref=e464]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
  - link "Записаться на консультацию" [ref=e466] [cursor=pointer]:
    - /url: https://t.me/katja_lami
```

# Test source

```ts
  75  |         clip: await services.boundingBox() || undefined,
  76  |       });
  77  |       const result = await visualHelper.compareWithBaseline(`${viewport.name}-services`, 0.1);
  78  | 
  79  |       expect(result.passed).toBe(true);
  80  |     });
  81  | 
  82  |     test('gallery section screenshot', async ({ page, visualHelper }) => {
  83  |       await page.goto('/');
  84  |       await page.waitForLoadState('networkidle');
  85  | 
  86  |       const gallery = page.locator('.galereya');
  87  |       await gallery.scrollIntoViewIfNeeded();
  88  |       await page.waitForTimeout(500);
  89  | 
  90  |       await visualHelper.takeScreenshot(`${viewport.name}-gallery`, {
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
> 175 |       expect(result.passed).toBe(true);
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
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
  191 |       expect(result.passed).toBe(true);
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
```