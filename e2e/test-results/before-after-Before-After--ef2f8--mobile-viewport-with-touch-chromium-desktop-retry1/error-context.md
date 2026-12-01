# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: before-after.spec.ts >> Before/After Separator (Разделитель До/После) >> should work on mobile viewport with touch
- Location: tests\before-after.spec.ts:94:3

# Error details

```
Error: touchscreen.tap: hasTouch must be enabled on the browser context before using the touchscreen.
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - banner [ref=f1e2]:
    - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=f1e4] [cursor=pointer]:
      - /url: "#"
      - generic [ref=f1e5]: EKATERINA BOGATKO
      - generic [ref=f1e6]: Перманентный макияж · Лида
  - main [ref=f1e7]:
    - generic [ref=f1e9]:
      - generic [ref=f1e10]:
        - paragraph [ref=f1e11]: Перманентный макияж в Лиде
        - heading [level=1] [ref=f1e12]:
          - text: Брови, губы и стрелки, которые
          - emphasis [ref=f1e13]: не нужно рисовать
          - text: по утрам
        - paragraph [ref=f1e14]: "Екатерина, мастер-инструктор. Делает перманент любой зоны и спасает чужие неудачные работы: синие и серые брови, старые стрелки. Консультация и эскиз бесплатно."
        - generic [ref=f1e15]:
          - link "Записаться на консультацию" [ref=f1e16] [cursor=pointer]:
            - /url: https://t.me/katja_lami
          - link "Смотреть «было / стало»" [ref=f1e20] [cursor=pointer]:
            - /url: "#raboty"
        - generic [ref=f1e23]:
          - generic [ref=f1e24]: 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=f1e27]: Вт–Сб 11:00–20:00
          - generic [ref=f1e31]: ул. 7 Ноября, 8к1
      - img "Екатерина, мастер перманентного макияжа" [ref=f1e36]
    - generic [ref=f1e38]:
      - generic [ref=f1e39]:
        - generic [ref=f1e40]: 290 Br
        - text: брови или губы
      - generic [ref=f1e41]:
        - generic [ref=f1e42]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=f1e43]:
        - generic [ref=f1e44]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=f1e45]:
        - generic [ref=f1e46]: 0 Br
        - text: консультация и эскиз
    - generic [ref=f1e48]:
      - generic [ref=f1e49]:
        - generic [ref=f1e50]:
          - paragraph [ref=f1e51]: Было / стало
          - heading [level=2] [ref=f1e52]:
            - text: Потяните шторку и сравните
            - emphasis [ref=f1e53]: сами
        - paragraph [ref=f1e54]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=f1e55]:
        - tab "Губы" [selected] [ref=f1e56] [cursor=pointer]
        - tab "Стрелки" [ref=f1e57] [cursor=pointer]
        - tab "Старая стрелка" [ref=f1e58] [cursor=pointer]
        - tab "Серые брови" [ref=f1e59] [cursor=pointer]
        - tab "Брови" [ref=f1e60] [cursor=pointer]
      - generic [ref=f1e61]:
        - 'img "Было: Перманент губ: бледный контур стал ровным и ярким." [ref=f1e62]'
        - 'img "Стало: Перманент губ: бледный контур стал ровным и ярким." [ref=f1e63]'
        - generic [ref=f1e64]: Было
        - generic [ref=f1e65]: Стало
        - slider "Сравнить было и стало" [ref=f1e67]
      - paragraph [ref=f1e71]: "Перманент губ: бледный контур стал ровным и ярким."
    - generic [ref=f1e73]:
      - generic [ref=f1e74]:
        - generic [ref=f1e75]:
          - paragraph [ref=f1e76]: Зоны и цены
          - heading [level=2] [ref=f1e77]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=f1e78]: одним сообщением
        - paragraph [ref=f1e79]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=f1e80]:
        - article [ref=f1e81]:
          - 'img "Брови: работа Екатерины" [ref=f1e82]'
          - generic [ref=f1e83]:
            - generic [ref=f1e84]:
              - heading "Брови" [level=3] [ref=f1e85]
              - generic [ref=f1e86]: 290 Br
            - paragraph [ref=f1e87]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - generic [ref=f1e88] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e89]
              - text: Добавить в запрос
        - article [ref=f1e90]:
          - 'img "Губы: работа Екатерины" [ref=f1e91]'
          - generic [ref=f1e92]:
            - generic [ref=f1e93]:
              - heading "Губы" [level=3] [ref=f1e94]
              - generic [ref=f1e95]: 290 Br
            - paragraph [ref=f1e96]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - generic [ref=f1e97] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e98]
              - text: Добавить в запрос
        - article [ref=f1e99]:
          - 'img "Веки: работа Екатерины" [ref=f1e100]'
          - generic [ref=f1e101]:
            - generic [ref=f1e102]:
              - heading "Веки" [level=3] [ref=f1e103]
              - generic [ref=f1e104]: 190 Br
            - paragraph [ref=f1e105]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - generic [ref=f1e106] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e107]
              - text: Добавить в запрос
        - article [ref=f1e108]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=f1e109]'
          - generic [ref=f1e110]:
            - generic [ref=f1e111]:
              - heading "Исправить старый татуаж" [level=3] [ref=f1e112]
              - generic [ref=f1e113]: 260 Br
            - paragraph [ref=f1e114]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - generic [ref=f1e115] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e116]
              - text: Добавить в запрос
        - article [ref=f1e117]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=f1e118]'
          - generic [ref=f1e119]:
            - generic [ref=f1e120]:
              - heading "Удаление татуажа" [level=3] [ref=f1e121]
              - generic [ref=f1e122]: 80 Br
            - paragraph [ref=f1e123]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - generic [ref=f1e124] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e125]
              - text: Добавить в запрос
        - article [ref=f1e126]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=f1e127]'
          - generic [ref=f1e128]:
            - generic [ref=f1e129]:
              - heading "Ламинирование ресниц" [level=3] [ref=f1e130]
              - generic [ref=f1e131]: 60 Br
            - paragraph [ref=f1e132]: Изгиб и уход за ресницами без наращивания.
            - generic [ref=f1e133] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=f1e134]
              - text: Добавить в запрос
      - generic [ref=f1e135]:
        - generic [ref=f1e136]:
          - heading "Ваш запрос" [level=3] [ref=f1e137]
          - generic [ref=f1e138]: 0 Br
          - paragraph [ref=f1e139]: Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.
        - generic [ref=f1e140]:
          - link "Отправить в WhatsApp" [ref=f1e141] [cursor=pointer]:
            - /url: https://wa.me/375298516756?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%BD%D0%B0%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%83%D1%8E%20%D0%BA%D0%BE%D0%BD%D1%81%D1%83%D0%BB%D1%8C%D1%82%D0%B0%D1%86%D0%B8%D1%8E.%20%D0%9A%D0%BE%D0%B3%D0%B4%D0%B0%20%D0%B5%D1%81%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B1%D0%BE%D0%B4%D0%BD%D0%BE%D0%B5%20%D0%B2%D1%80%D0%B5%D0%BC%D1%8F%3F
          - link "Telegram (текст скопируется)" [ref=f1e144] [cursor=pointer]:
            - /url: https://t.me/katja_lami
      - paragraph [ref=f1e148]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=f1e151]:
      - figure [ref=f1e152]:
        - img "Перманент губ, крупный план" [ref=f1e153]
      - figure [ref=f1e154]:
        - img "Межресничка, крупный план" [ref=f1e155]
      - figure [ref=f1e156]:
        - img "Межресничка и ресницы, крупный план" [ref=f1e157]
      - figure [ref=f1e158]:
        - 'img "Стрелки и межресничка: три работы" [ref=f1e159]'
      - figure [ref=f1e160]:
        - img "Ламинирование ресниц" [ref=f1e161]
    - generic [ref=f1e163]:
      - figure [ref=f1e164]:
        - img "Екатерина в студии" [ref=f1e165]
      - generic [ref=f1e166]:
        - paragraph [ref=f1e167]: О мастере
        - heading [level=2] [ref=f1e168]:
          - text: Екатерина,
          - emphasis [ref=f1e169]: мастер-инструктор
        - paragraph [ref=f1e170]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=f1e171]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=f1e172]:
          - listitem [ref=f1e173]:
            - generic [ref=f1e176]: Бесплатная консультация и эскиз
          - listitem [ref=f1e177]:
            - generic [ref=f1e180]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=f1e181]:
            - generic [ref=f1e184]: Трихопигментация
          - listitem [ref=f1e185]:
            - generic [ref=f1e190]: Подарочные сертификаты на любую услугу
          - listitem [ref=f1e191]:
            - generic [ref=f1e194]: Оплата картой или наличными
          - listitem [ref=f1e195]:
            - generic [ref=f1e200]: Парковка рядом, Wi-Fi в студии
    - generic [ref=f1e202]:
      - generic [ref=f1e203]:
        - generic [ref=f1e204]:
          - paragraph [ref=f1e205]: Отзывы
          - heading [level=2] [ref=f1e206]:
            - text: Что пишут
            - emphasis [ref=f1e207]: клиентки
        - generic [ref=f1e208]:
          - generic [ref=f1e209]: 4,7
          - generic [ref=f1e210]: 10 оценокна Яндекс Картах
      - generic [ref=f1e211]:
        - figure [ref=f1e212]:
          - generic "5 звёзд" [ref=f1e213]
          - paragraph [ref=f1e226]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
          - paragraph [ref=f1e227]: Анна, 2024
        - figure [ref=f1e228]:
          - generic "5 звёзд" [ref=f1e229]
          - paragraph [ref=f1e242]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
          - paragraph [ref=f1e243]: Мария, 2024
        - figure [ref=f1e244]:
          - generic "5 звёзд" [ref=f1e245]
          - paragraph [ref=f1e258]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
          - paragraph [ref=f1e259]: Елена, 2024
        - figure [ref=f1e260]:
          - generic "5 звёзд" [ref=f1e261]
          - paragraph [ref=f1e274]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
          - paragraph [ref=f1e275]: Ольга, 2023
    - generic [ref=f1e277]:
      - generic [ref=f1e278]:
        - generic [ref=f1e279]:
          - paragraph [ref=f1e280]: Обучение
          - heading [level=2] [ref=f1e284]:
            - text: Хотите сами стать мастером?
            - emphasis [ref=f1e285]: Научу
        - paragraph [ref=f1e286]: Индивидуально или в паре, с работой на моделях. Подробную программу Екатерина пришлёт в личные сообщения.
      - generic [ref=f1e287]:
        - article [ref=f1e288]:
          - heading "Перманент с нуля" [level=3] [ref=f1e289]
          - paragraph [ref=f1e290]: Индивидуально, около месяца
          - list [ref=f1e291]:
            - listitem [ref=f1e292]:
              - generic [ref=f1e295]: "Брови база: 4 дня погружения и неделя онлайн, 5 моделей"
            - listitem [ref=f1e296]:
              - generic [ref=f1e299]: "Губы база: 2 дня, 3 модели"
            - listitem [ref=f1e300]:
              - generic [ref=f1e303]: "Межресничка: 1 день интенсивной отработки"
            - listitem [ref=f1e304]:
              - generic [ref=f1e307]: "Тест-драйв профессии: 5 часов, чтобы примерить её на себя"
        - article [ref=f1e308]:
          - heading "Повышение по перманенту" [level=3] [ref=f1e309]
          - paragraph [ref=f1e310]: Для действующих мастеров
          - list [ref=f1e311]:
            - listitem [ref=f1e312]:
              - generic [ref=f1e315]: "МК «Штрих, схема, контур»: работа над ошибками на латексе"
            - listitem [ref=f1e316]:
              - generic [ref=f1e319]: "МК брови, губы или глаза: 1 день, 1 модель"
            - listitem [ref=f1e320]:
              - generic [ref=f1e323]: МК «Возрастная кожа»
            - listitem [ref=f1e324]:
              - generic [ref=f1e327]: "МК «Перекрытие бровей»: работа с цветом"
        - article [ref=f1e328]:
          - heading "Ламинирование и брови" [level=3] [ref=f1e329]
          - paragraph [ref=f1e330]: Дополнительный доход в прайс
          - list [ref=f1e331]:
            - listitem [ref=f1e332]:
              - generic [ref=f1e335]: "Ламинирование ресниц: экспресс за 1 день или VIP-курс за 3 дня"
            - listitem [ref=f1e336]:
              - generic [ref=f1e339]: "Бровист: экспресс за 1 день, 3 отработки"
            - listitem [ref=f1e340]:
              - generic [ref=f1e343]: МК по скорости и валикам
      - generic [ref=f1e344]:
        - generic [ref=f1e345]: Курсы от 450 Br
        - link "Узнать программу" [ref=f1e346] [cursor=pointer]:
          - /url: https://t.me/katja_lami
    - generic [ref=f1e351]:
      - generic [ref=f1e352]:
        - paragraph [ref=f1e353]: Как добраться
        - heading "Лида, ул. 7 Ноября, 8к1" [level=2] [ref=f1e357]
        - list [ref=f1e358]:
          - listitem [ref=f1e359]:
            - generic [ref=f1e364]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=f1e365]:
            - generic [ref=f1e370]: Рядом есть парковка
          - listitem [ref=f1e371]:
            - generic [ref=f1e375]: Вторник–суббота, 11:00–20:00, по предварительной записи
        - link "Открыть на Яндекс Картах" [ref=f1e377] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=f1e381]:
        - link "Telegram @katja_lami" [ref=f1e382] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=f1e383]: Telegram
          - generic [ref=f1e387]: "@katja_lami"
        - link "WhatsApp +375 29 851-67-56" [ref=f1e388] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=f1e389]: WhatsApp
          - generic [ref=f1e392]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=f1e393] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=f1e394]: Viber
          - generic [ref=f1e397]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=f1e398] [cursor=pointer]:
          - /url: tel:+375298516756
          - generic [ref=f1e399]: Позвонить
          - generic [ref=f1e402]: +375 29 851-67-56
        - link "Instagram @ekarerina_bogatko_pm" [ref=f1e403] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=f1e404]: Instagram
          - generic [ref=f1e408]: "@ekarerina_bogatko_pm"
    - generic [ref=f1e410]:
      - generic [ref=f1e412]:
        - paragraph [ref=f1e413]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=f1e414]
      - generic [ref=f1e415]:
        - group [ref=f1e416]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=f1e417] [cursor=pointer]
        - group [ref=f1e419]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=f1e420] [cursor=pointer]
        - group [ref=f1e422]:
          - generic "Консультация платная?" [ref=f1e423] [cursor=pointer]
        - group [ref=f1e425]:
          - generic "Где находится студия и когда работает?" [ref=f1e426] [cursor=pointer]
        - group [ref=f1e428]:
          - generic "Как записаться?" [ref=f1e429] [cursor=pointer]
        - group [ref=f1e431]:
          - generic "Есть ли обучение перманенту?" [ref=f1e432] [cursor=pointer]
  - contentinfo [ref=f1e434]:
    - generic [ref=f1e435]:
      - link "EKATERINA BOGATKO Перманентный макияж · Лида" [ref=f1e436] [cursor=pointer]:
        - /url: "#"
        - generic [ref=f1e437]: EKATERINA BOGATKO
        - generic [ref=f1e438]: Перманентный макияж · Лида
      - paragraph [ref=f1e439]: Черновик сайта, 29.11.2026. Адрес, часы, цены, отзывы и фото взяты из карточки студии на Яндекс Картах, программы курсов с афиш студии. Цены в карточке давно не обновлялись, на готовом сайте поставим актуальные.
  - link "Записаться на консультацию" [ref=f1e441] [cursor=pointer]:
    - /url: https://t.me/katja_lami
```

# Test source

```ts
  3   | test.describe('Before/After Separator (Разделитель До/После)', () => {
  4   |   test.beforeEach(async ({ page }) => {
  5   |     await page.goto('/');
  6   |     await page.waitForLoadState('networkidle');
  7   |   });
  8   | 
  9   |   test('should have clip-path based separator', async ({ page }) => {
  10  |     const posleImg = page.locator('.shtorka .posle');
  11  |     const style = await posleImg.getAttribute('style');
  12  |     expect(style).toContain('clip-path');
  13  |   });
  14  | 
  15  |   test('separator line should be visible', async ({ page }) => {
  16  |     const rez = page.locator('.shtorka .rez');
  17  |     await expect(rez).toBeVisible();
  18  |   });
  19  | 
  20  |   test('separator should move with slider handle', async ({ page }) => {
  21  |     const shtorka = page.locator('#shtorka');
  22  |     const ruchka = page.locator('.shtorka .ruchka');
  23  |     const rez = page.locator('.shtorka .rez');
  24  | 
  25  |     await ruchka.focus();
  26  |     await page.keyboard.press('ArrowRight');
  27  |     await page.keyboard.press('ArrowRight');
  28  |     await page.keyboard.press('ArrowRight');
  29  | 
  30  |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  31  |     const xPercent = parseFloat(xValue);
  32  | 
  33  |     const ruchkaLeft = await ruchka.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
  34  |     const rezLeft = await rez.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
  35  | 
  36  |     expect(ruchkaLeft).toBe(`${xPercent}%`);
  37  |     expect(rezLeft).toBe(`${xPercent}%`);
  38  |   });
  39  | 
  40  |   test('before image should be fully visible at 4%', async ({ page }) => {
  41  |     const shtorka = page.locator('#shtorka');
  42  |     const ruchka = page.locator('.shtorka .ruchka');
  43  | 
  44  |     await ruchka.focus();
  45  |     for (let i = 0; i < 20; i++) {
  46  |       await page.keyboard.press('ArrowLeft');
  47  |     }
  48  | 
  49  |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  50  |     const xPercent = parseFloat(xValue);
  51  |     expect(xPercent).toBe(4);
  52  | 
  53  |     const posleClipPath = await page.locator('.shtorka .posle').evaluate(el => getComputedStyle(el).clipPath);
  54  |     expect(posleClipPath).toContain('inset(0 0 0 4%)');
  55  |   });
  56  | 
  57  |   test('after image should be fully visible at 96%', async ({ page }) => {
  58  |     const shtorka = page.locator('#shtorka');
  59  |     const ruchka = page.locator('.shtorka .ruchka');
  60  | 
  61  |     await ruchka.focus();
  62  |     for (let i = 0; i < 20; i++) {
  63  |       await page.keyboard.press('ArrowRight');
  64  |     }
  65  | 
  66  |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  67  |     const xPercent = parseFloat(xValue);
  68  |     expect(xPercent).toBe(96);
  69  | 
  70  |     const posleClipPath = await page.locator('.shtorka .posle').evaluate(el => getComputedStyle(el).clipPath);
  71  |     expect(posleClipPath).toContain('inset(0 0 0 96%)');
  72  |   });
  73  | 
  74  |   test('should work with pointer/touch events', async ({ page }) => {
  75  |     const shtorka = page.locator('#shtorka');
  76  |     const box = await shtorka.boundingBox();
  77  |     if (!box) throw new Error('Shtorka not found');
  78  | 
  79  |     const startX = box.x + box.width * 0.5;
  80  |     const startY = box.y + box.height * 0.5;
  81  |     const endX = box.x + box.width * 0.8;
  82  | 
  83  |     await page.mouse.move(startX, startY);
  84  |     await page.mouse.down();
  85  |     await page.mouse.move(endX, startY);
  86  |     await page.mouse.up();
  87  | 
  88  |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  89  |     const xPercent = parseFloat(xValue);
  90  |     expect(xPercent).toBeGreaterThan(50);
  91  |     expect(xPercent).toBeLessThanOrEqual(96);
  92  |   });
  93  | 
  94  |   test('should work on mobile viewport with touch', async ({ page }) => {
  95  |     await page.setViewportSize({ width: 393, height: 852 });
  96  |     await page.goto('/');
  97  |     await page.waitForLoadState('networkidle');
  98  | 
  99  |     const shtorka = page.locator('#shtorka');
  100 |     const box = await shtorka.boundingBox();
  101 |     if (!box) throw new Error('Shtorka not found');
  102 | 
> 103 |     await page.touchscreen.tap(box.x + box.width * 0.5, box.y + box.height * 0.5);
      |                            ^ Error: touchscreen.tap: hasTouch must be enabled on the browser context before using the touchscreen.
  104 | 
  105 |     const xValue = await shtorka.evaluate(el => getComputedStyle(el).getPropertyValue('--x'));
  106 |     const xPercent = parseFloat(xValue);
  107 |     expect(xPercent).toBeGreaterThanOrEqual(4);
  108 |     expect(xPercent).toBeLessThanOrEqual(96);
  109 |   });
  110 | 
  111 |   test('slider handle should be centered on separator line', async ({ page }) => {
  112 |     const ruchka = page.locator('.shtorka .ruchka');
  113 |     const rez = page.locator('.shtorka .rez');
  114 | 
  115 |     const ruchkaLeft = await ruchka.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
  116 |     const rezLeft = await rez.evaluate(el => getComputedStyle(el).getPropertyValue('left'));
  117 | 
  118 |     expect(ruchkaLeft).toBe(rezLeft);
  119 |   });
  120 | 
  121 |   test('separator should have correct dimensions', async ({ page }) => {
  122 |     const rez = page.locator('.shtorka .rez');
  123 | 
  124 |     const width = await rez.evaluate(el => getComputedStyle(el).width);
  125 |     const height = await rez.evaluate(el => getComputedStyle(el).height);
  126 |     const background = await rez.evaluate(el => getComputedStyle(el).backgroundColor);
  127 | 
  128 |     expect(width).toBe('2px');
  129 |     expect(height).toBe('100%');
  130 |     expect(background).toBe('rgb(245, 239, 229)');
  131 |   });
  132 | 
  133 |   test('clip-path should use CSS variable --x', async ({ page }) => {
  134 |     const posleImg = page.locator('.shtorka .posle');
  135 |     const clipPath = await posleImg.evaluate(el => getComputedStyle(el).clipPath);
  136 | 
  137 |     expect(clipPath).toContain('inset(0 0 0');
  138 |     expect(clipPath).toContain('%');
  139 |   });
  140 | });
```