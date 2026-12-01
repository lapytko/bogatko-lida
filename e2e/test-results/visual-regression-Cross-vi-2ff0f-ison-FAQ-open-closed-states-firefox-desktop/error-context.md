# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-regression.spec.ts >> Cross-viewport visual comparison >> FAQ open/closed states
- Location: tests\visual-regression.spec.ts:250:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - banner [ref=f2e2]:
    - generic [ref=f2e3]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=f2e4] [cursor=pointer]:
        - /url: "#"
        - generic [ref=f2e5]: EKATERINA BOGATKO
        - generic [ref=f2e6]: Перманентный макияж · Лида
      - link "Записаться" [ref=f2e7] [cursor=pointer]:
        - /url: https://t.me/katja_lami
  - main [ref=f2e11]:
    - generic [ref=f2e13]:
      - generic [ref=f2e14]:
        - paragraph [ref=f2e15]: Перманентный макияж в Лиде
        - heading [level=1] [ref=f2e16]:
          - text: Брови, губы и стрелки, которые
          - emphasis [ref=f2e17]: не нужно рисовать
          - text: по утрам
        - paragraph [ref=f2e18]: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
        - generic [ref=f2e19]:
          - link "Записаться на консультацию" [ref=f2e20] [cursor=pointer]:
            - /url: https://t.me/katja_lami
          - link "Смотреть «было / стало»" [ref=f2e24] [cursor=pointer]:
            - /url: "#raboty"
        - generic [ref=f2e28]:
          - generic [ref=f2e29]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=f2e32]: Вт–Сб 11:00–20:00
          - generic [ref=f2e36]: ул. 7 Ноября, 8к1
      - generic [ref=f2e40]:
        - img "Екатерина, мастер перманентного макияжа" [ref=f2e41]
        - paragraph [ref=f2e42]:
          - generic [ref=f2e43]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=f2e45]:
      - generic [ref=f2e46]:
        - generic [ref=f2e47]: 290 Br
        - text: брови или губы
      - generic [ref=f2e48]:
        - generic [ref=f2e49]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=f2e50]:
        - generic [ref=f2e51]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=f2e52]:
        - generic [ref=f2e53]: 0 Br
        - text: консультация и эскиз
    - generic [ref=f2e55]:
      - generic [ref=f2e56]:
        - generic [ref=f2e57]:
          - paragraph [ref=f2e58]: Было / стало
          - heading [level=2] [ref=f2e59]:
            - text: Потяните шторку и сравните
            - emphasis [ref=f2e60]: сами
        - paragraph [ref=f2e61]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=f2e62]:
        - tab "Губы" [selected] [ref=f2e63] [cursor=pointer]
        - tab "Стрелки" [ref=f2e64] [cursor=pointer]
        - tab "Старая стрелка" [ref=f2e65] [cursor=pointer]
        - tab "Серые брови" [ref=f2e66] [cursor=pointer]
        - tab "Брови" [ref=f2e67] [cursor=pointer]
      - generic [ref=f2e68]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=f2e69]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=f2e70]'
        - generic [ref=f2e71]: Было
        - generic [ref=f2e72]: Стало
        - slider "Сравнить было и стало" [ref=f2e74]
      - paragraph [ref=f2e79]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=f2e81]:
      - generic [ref=f2e82]:
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Зоны и цены
          - heading [level=2] [ref=f2e85]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=f2e86]: одним сообщением
        - paragraph [ref=f2e87]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=f2e88]:
        - article [ref=f2e89]:
          - 'img "Брови: работа Екатерины" [ref=f2e90]'
          - generic [ref=f2e91]:
            - generic [ref=f2e92]:
              - heading "Брови" [level=3] [ref=f2e93]
              - generic [ref=f2e94]: 290 Br
            - paragraph [ref=f2e95]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=f2e96] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e97]
              - text: Добавить в запрос
        - article [ref=f2e98]:
          - 'img "Губы: работа Екатерины" [ref=f2e99]'
          - generic [ref=f2e100]:
            - generic [ref=f2e101]:
              - heading "Губы" [level=3] [ref=f2e102]
              - generic [ref=f2e103]: 290 Br
            - paragraph [ref=f2e104]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=f2e105] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e106]
              - text: Добавить в запрос
        - article [ref=f2e107]:
          - 'img "Веки: работа Екатерины" [ref=f2e108]'
          - generic [ref=f2e109]:
            - generic [ref=f2e110]:
              - heading "Веки" [level=3] [ref=f2e111]
              - generic [ref=f2e112]: 190 Br
            - paragraph [ref=f2e113]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=f2e114] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e115]
              - text: Добавить в запрос
        - article [ref=f2e116]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=f2e117]'
          - generic [ref=f2e118]:
            - generic [ref=f2e119]:
              - heading "Исправить старый татуаж" [level=3] [ref=f2e120]
              - generic [ref=f2e121]: 260 Br
            - paragraph [ref=f2e122]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=f2e123] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e124]
              - text: Добавить в запрос
        - article [ref=f2e125]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=f2e126]'
          - generic [ref=f2e127]:
            - generic [ref=f2e128]:
              - heading "Удаление татуажа" [level=3] [ref=f2e129]
              - generic [ref=f2e130]: 80 Br
            - paragraph [ref=f2e131]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=f2e132] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e133]
              - text: Добавить в запрос
        - article [ref=f2e134]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=f2e135]'
          - generic [ref=f2e136]:
            - generic [ref=f2e137]:
              - heading "Ламинирование ресниц" [level=3] [ref=f2e138]
              - generic [ref=f2e139]: 60 Br
            - paragraph [ref=f2e140]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=f2e141] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f2e142]
              - text: Добавить в запрос
      - generic [ref=f2e143]:
        - generic [ref=f2e144]:
          - heading "Ваш запрос" [level=3] [ref=f2e145]
          - generic [ref=f2e146]: 0 Br
          - paragraph [ref=f2e147]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=f2e148]:
          - link "Отправить в WhatsApp" [ref=f2e149] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=f2e152] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=f2e156]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=f2e159]:
      - figure [ref=f2e160]:
        - img "Перманент губ, крупный план" [ref=f2e161]
      - figure [ref=f2e162]:
        - img "Межресничка, крупный план" [ref=f2e163]
      - figure [ref=f2e164]:
        - img "Межресничка и ресницы, крупный план" [ref=f2e165]
      - figure [ref=f2e166]:
        - 'img "Стрелки и межресничка: три работы" [ref=f2e167]'
      - figure [ref=f2e168]:
        - img "Ламинирование ресниц" [ref=f2e169]
    - generic [ref=f2e171]:
      - figure [ref=f2e172]:
        - img "Екатерина в студии" [ref=f2e173]
      - generic [ref=f2e174]:
        - paragraph [ref=f2e175]: О мастере
        - heading [level=2] [ref=f2e176]:
          - text: Екатерина,
          - emphasis [ref=f2e177]: мастер-инструктор
        - paragraph [ref=f2e178]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=f2e179]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=f2e180]:
          - listitem [ref=f2e181]:
            - generic [ref=f2e185]: Бесплатная консультация и эскиз
          - listitem [ref=f2e186]:
            - generic [ref=f2e189]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=f2e190]:
            - generic [ref=f2e193]: Трихопигментация
          - listitem [ref=f2e194]:
            - generic [ref=f2e200]: Подарочные сертификаты на любую услугу
          - listitem [ref=f2e201]:
            - generic [ref=f2e205]: Оплата картой или наличными
          - listitem [ref=f2e206]:
            - generic [ref=f2e212]: Парковка рядом, Wi-Fi в студии
    - generic [ref=f2e214]:
      - generic [ref=f2e215]:
        - generic [ref=f2e216]:
          - paragraph [ref=f2e217]: Отзывы
          - heading [level=2] [ref=f2e218]:
            - text: Что пишут
            - emphasis [ref=f2e219]: клиентки
        - generic [ref=f2e220]:
          - generic [ref=f2e221]: 4,7
          - generic [ref=f2e222]: 10 оценокна Яндекс Картах
      - generic [ref=f2e223]:
        - figure [ref=f2e224]:
          - generic "5 звёзд" [ref=f2e225]
          - paragraph [ref=f2e238]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=f2e239]: Анна, 2024
        - figure [ref=f2e240]:
          - generic "5 звёзд" [ref=f2e241]
          - paragraph [ref=f2e254]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=f2e255]: Мария, 2024
        - figure [ref=f2e256]:
          - generic "5 звёзд" [ref=f2e257]
          - paragraph [ref=f2e270]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=f2e271]: Елена, 2024
        - figure [ref=f2e272]:
          - generic "5 звёзд" [ref=f2e273]
          - paragraph [ref=f2e286]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=f2e287]: Ольга, 2023
    - generic [ref=f2e289]:
      - generic [ref=f2e290]:
        - generic [ref=f2e291]:
          - paragraph [ref=f2e292]: Обучение
          - heading [level=2] [ref=f2e297]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=f2e298]: Научу
        - paragraph [ref=f2e299]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=f2e300]:
        - article [ref=f2e301]:
          - heading "Перманент с нуля" [level=3] [ref=f2e302]
          - paragraph [ref=f2e303]: Индивидуально, около месяца
          - list [ref=f2e304]:
            - listitem [ref=f2e305]:
              - generic [ref=f2e308]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=f2e309]:
              - generic [ref=f2e312]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=f2e313]:
              - generic [ref=f2e316]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=f2e317]:
              - generic [ref=f2e320]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=f2e321]:
          - heading "Повышение по перманенту" [level=3] [ref=f2e322]
          - paragraph [ref=f2e323]: Для действующих мастеров
          - list [ref=f2e324]:
            - listitem [ref=f2e325]:
              - generic [ref=f2e328]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=f2e329]:
              - generic [ref=f2e332]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=f2e333]:
              - generic [ref=f2e336]: МК «Возрастная кожа»
            - listitem [ref=f2e337]:
              - generic [ref=f2e340]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=f2e341]:
          - heading "Ламинирование и брови" [level=3] [ref=f2e342]
          - paragraph [ref=f2e343]: Дополнительный доход в прайс
          - list [ref=f2e344]:
            - listitem [ref=f2e345]:
              - generic [ref=f2e348]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=f2e349]:
              - generic [ref=f2e352]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=f2e353]:
              - generic [ref=f2e356]: МК по скорости и валикам
      - generic [ref=f2e357]:
        - generic [ref=f2e358]: Курсы от 450 Br
        - link "Узнать программу" [ref=f2e359] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=f2e364]:
      - generic [ref=f2e365]:
        - paragraph [ref=f2e366]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=f2e370]
        - list [ref=f2e371]:
          - listitem [ref=f2e372]:
            - generic [ref=f2e381]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=f2e382]:
            - generic [ref=f2e388]: Рядом есть парковка
          - listitem [ref=f2e389]:
            - generic [ref=f2e393]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=f2e395] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=f2e399]:
        - link "Telegram @katja_lami" [ref=f2e400] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=f2e401]: Telegram
          - generic [ref=f2e405]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=f2e406] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=f2e407]: WhatsApp
          - generic [ref=f2e410]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=f2e411] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=f2e412]: Viber
          - generic [ref=f2e415]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=f2e416] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=f2e417]: Позвонить
          - generic [ref=f2e420]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=f2e421] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=f2e422]: Instagram
          - generic [ref=f2e427]: "@ekarerina_bogatko_pm"
    - generic [ref=f2e429]:
      - generic [ref=f2e431]:
        - paragraph [ref=f2e432]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=f2e433]
      - generic [ref=f2e434]:
        - group [ref=f2e435]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=f2e436] [cursor=pointer]
        - group [ref=f2e440]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=f2e441] [cursor=pointer]
        - group [ref=f2e445]:
          - generic "Консультация платная?" [ref=f2e446] [cursor=pointer]
        - group [ref=f2e450]:
          - generic "Где находится студия и когда работает?" [ref=f2e451] [cursor=pointer]
        - group [ref=f2e455]:
          - generic "Как записаться?" [ref=f2e456] [cursor=pointer]
        - group [ref=f2e460]:
          - generic "Есть ли обучение перманенту?" [ref=f2e461] [cursor=pointer]
  - contentinfo [ref=f2e465]:
    - generic [ref=f2e466]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=f2e467] [cursor=pointer]:
        - /url: "#"
        - generic [ref=f2e468]: EKATERINA BOGATKO
        - generic [ref=f2e469]: Перманентный макияж · Лида
      - paragraph [ref=f2e470]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
```

# Test source

```ts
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
  175 |       expect(result.passed).toBe(true);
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
> 265 |       expect(result.passed).toBe(true);
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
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
  276 |       result = await visualHelper.compareWithBaseline(`${viewport.name}-faq-open`, 0.1);
  277 |       expect(result.passed).toBe(true);
  278 |     }
  279 |   });
  280 | });
```