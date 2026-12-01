# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-regression.spec.ts >> Visual Regression: tablet-1024 >> FAQ section screenshot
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