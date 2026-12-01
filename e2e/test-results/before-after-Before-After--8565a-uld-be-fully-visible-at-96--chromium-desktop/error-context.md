# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: before-after.spec.ts >> Before/After Separator (Разделитель До/После) >> after image should be fully visible at 96%
- Location: tests\before-after.spec.ts:57:3

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "inset(0 0 0 96%)"
Received string:    "inset(0px 0px 0px 96%)"
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Студия Екатерины Богатко Перманентный макияж · Лида" [ref=e4] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e5]: Студия Екатерины Богатко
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
          - generic [ref=e34]: ★ 4,7 · 10 оценок на Яндекс Картах
          - generic [ref=e35]: Вт–Сб 11:00–20:00
          - generic [ref=e39]: ул. 7 Ноября, 8к1
      - generic [ref=e43]:
        - img "Екатерина, мастер перманентного макияжа" [ref=e44]
        - paragraph [ref=e45]:
          - generic [ref=e46]: Екатерина
          - text: Мастер-инструктор по перманенту и ламинированию
    - generic [ref=e48]:
      - generic [ref=e49]:
        - generic [ref=e50]: 290 Br
        - text: брови или губы
      - generic [ref=e51]:
        - generic [ref=e52]: от 190 Br
        - text: межресничка и стрелки
      - generic [ref=e53]:
        - generic [ref=e54]: от 260 Br
        - text: перекрытие старого татуажа
      - generic [ref=e55]:
        - generic [ref=e56]: 0 Br
        - text: консультация и эскиз
    - generic [ref=e58]:
      - generic [ref=e59]:
        - generic [ref=e60]:
          - paragraph [ref=e61]: Было / стало
          - heading [level=2] [ref=e62]:
            - text: Потяните шторку и сравните
            - emphasis [ref=e63]: сами
        - paragraph [ref=e64]: "Пять настоящих работ Екатерины: снимки до процедуры и сразу после. Ведите ползунок влево и вправо."
      - tablist "Работы" [ref=e65]:
        - tab "Губы" [selected] [ref=e66] [cursor=pointer]
        - tab "Стрелки" [ref=e67] [cursor=pointer]
        - tab "Старая стрелка" [ref=e68] [cursor=pointer]
        - tab "Серые брови" [ref=e69] [cursor=pointer]
        - tab "Брови" [ref=e70] [cursor=pointer]
      - generic [ref=e71]:
        - 'img "Было: Бледный контур стал ровным и ярким." [ref=e72]'
        - 'img "Стало: Бледный контур стал ровным и ярким." [ref=e73]'
        - generic [ref=e74]: Было
        - generic [ref=e75]: Стало
        - slider "Сравнить было и стало" [active] [ref=e77]
      - paragraph [ref=e81]: Бледный контур стал ровным и ярким.
    - generic [ref=e83]:
      - generic [ref=e84]:
        - generic [ref=e85]:
          - paragraph [ref=e86]: Зоны и цены
          - heading [level=2] [ref=e87]:
            - text: Отметьте, что хотите, и отправьте
            - emphasis [ref=e88]: одним сообщением
        - paragraph [ref=e89]: Сайт посчитает ориентир по цене и соберёт текст для Екатерины. Остаётся нажать «Отправить».
      - generic [ref=e90]:
        - article [ref=e91]:
          - 'img "Брови: работа Екатерины" [ref=e92]'
          - generic [ref=e93]:
            - generic [ref=e94]:
              - heading "Брови" [level=3] [ref=e95]
              - generic [ref=e96]: 290 Br
            - paragraph
            - paragraph [ref=e97]: Форма и цвет под ваше лицо. Сначала эскиз на бесплатной консультации, потом процедура.
            - paragraph
            - generic [ref=e98] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e99]
              - text: Добавить в запрос
        - article [ref=e100]:
          - 'img "Губы: работа Екатерины" [ref=e101]'
          - generic [ref=e102]:
            - generic [ref=e103]:
              - heading "Губы" [level=3] [ref=e104]
              - generic [ref=e105]: 290 Br
            - paragraph
            - paragraph [ref=e106]: Ровный контур и свой оттенок. Сложный исходник, асимметрию и шрамы Екатерина берёт по той же цене.
            - paragraph
            - generic [ref=e107] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e108]
              - text: Добавить в запрос
        - article [ref=e109]:
          - 'img "Веки: работа Екатерины" [ref=e110]'
          - generic [ref=e111]:
            - generic [ref=e112]:
              - heading "Веки" [level=3] [ref=e113]
              - generic [ref=e114]: от 190 Br
            - paragraph
            - paragraph [ref=e115]: Межресничка, межресничка с растушёвкой или стрелка с растушёвкой. Цена зависит от техники.
            - paragraph
            - generic [ref=e116] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e117]
              - text: Добавить в запрос
        - article [ref=e118]:
          - 'img "Исправить старый татуаж: работа Екатерины" [ref=e119]'
          - generic [ref=e120]:
            - generic [ref=e121]:
              - heading "Исправить старый татуаж" [level=3] [ref=e122]
              - generic [ref=e123]: от 260 Br
            - paragraph
            - paragraph [ref=e124]: Перекрытие синих, серых и неудачных работ. Стоимость зависит от сложности.
            - paragraph
            - generic [ref=e125] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e126]
              - text: Добавить в запрос
        - article [ref=e127]:
          - 'img "Удаление татуажа: работа Екатерины" [ref=e128]'
          - generic [ref=e129]:
            - generic [ref=e130]:
              - heading "Удаление татуажа" [level=3] [ref=e131]
              - generic [ref=e132]: 80 Br
            - paragraph [ref=e133]
            - paragraph [ref=e134]: "Когда перекрыть нельзя: сначала выводим старый пигмент."
            - paragraph [ref=e135]
            - generic [ref=e136] [cursor=pointer]:
              - checkbox "Добавить в запрос" [ref=e137]
              - text: Добавить в запрос
        - article [ref=e138]:
          - 'img "Ламинирование ресниц: работа Екатерины" [ref=e139]'
          - generic [ref=e140]:
            - generic [ref=e141]:
              - heading "Ламинирование ресниц" [level=3] [ref=e142]
              - generic [ref=e143]: 60 Br
            - paragraph [ref=e144]
            - paragraph [ref=e145]: Изгиб и уход за ресницами без наращивания.
            - paragraph [ref=e146]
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
      - paragraph [ref=e162]:
        - paragraph [ref=e163]: "Цены из карточки студии на Яндекс Картах. Точную стоимость Екатерина назовёт на консультации: она зависит от техники и исходника."
    - generic [ref=e166]:
      - figure [ref=e167]:
        - img "Перманент губ, крупный план" [ref=e168]
      - figure [ref=e169]:
        - img "Межресничка, крупный план" [ref=e170]
      - figure [ref=e171]:
        - img "Межресничка и ресницы, крупный план" [ref=e172]
      - figure [ref=e173]:
        - 'img "Стрелки и межресничка: три работы" [ref=e174]'
      - figure [ref=e175]:
        - img "Ламинирование ресниц" [ref=e176]
    - generic [ref=e178]:
      - figure [ref=e179]:
        - img "Екатерина" [ref=e180]
      - generic [ref=e181]:
        - paragraph [ref=e182]: О мастере
        - heading "Екатерина, мастер-инструктор" [level=2] [ref=e183]
        - paragraph [ref=e184]:
          - paragraph [ref=e185]: Учит перманенту других мастеров и сама работает со всеми зонами, а сложные случаи, где после другого мастера остались синие брови или поплывшая стрелка, считает своей коронной темой. Перед процедурой рисует эскиз и подробно объясняет, как ухаживать за перманентом.
        - blockquote [ref=e186]: «Катерина прислушивается к каждому желанию клиента, подскажет и подберёт лучший вариант»Ольга, отзыв на Яндекс Картах
        - list [ref=e187]:
          - listitem [ref=e188]:
            - generic [ref=e191]: Бесплатная консультация и эскиз
          - listitem [ref=e192]:
            - generic [ref=e195]: Перекрытие синих, серых и цветных бровей
          - listitem [ref=e196]:
            - generic [ref=e199]: Трихопигментация
          - listitem [ref=e200]:
            - generic [ref=e203]: Подарочные сертификаты на любую услугу
          - listitem [ref=e204]:
            - generic [ref=e207]: Оплата картой или наличными
          - listitem [ref=e208]:
            - generic [ref=e211]: Парковка рядом, Wi-Fi в студии
    - generic [ref=e213]:
      - generic [ref=e214]:
        - generic [ref=e215]:
          - paragraph [ref=e216]: Отзывы
          - heading [level=2] [ref=e217]:
            - text: Что пишут
            - emphasis [ref=e218]: клиентки
        - generic [ref=e219]:
          - generic [ref=e220]: 4,7
          - generic [ref=e221]: 10 оценокна Яндекс Картах
      - generic [ref=e222]:
        - figure [ref=e223]:
          - generic "5 звёзд" [ref=e224]
          - blockquote [ref=e235]:
            - paragraph [ref=e236]: Екатерина — настоящий профессионал! Делала перманент бровей, результат превзошел ожидания. Форма идеальная, цвет натуральный. Спасибо!
            - generic [ref=e237]: Анна, 2024
        - figure [ref=e238]:
          - generic "5 звёзд" [ref=e239]
          - blockquote [ref=e250]:
            - paragraph [ref=e251]: Исправила старый синий татуаж бровей. Очень тщательно подходила к выбору пигмента, результат натуральный. Рекомендую!
            - generic [ref=e252]: Мария, 2024
        - figure [ref=e253]:
          - generic "5 звёзд" [ref=e254]
          - blockquote [ref=e265]:
            - paragraph [ref=e266]: Делала ламинирование ресниц — очень нравится эффект! Екатерина объяснила всё, как ухаживать. Уютная студия, приятная атмосфера.
            - generic [ref=e267]: Елена, 2024
        - figure [ref=e268]:
          - generic "5 звёзд" [ref=e269]
          - blockquote [ref=e280]:
            - paragraph [ref=e281]: Перекрыла старую стрелку на глазах. Ровно, симметрично, цвет идеально подошел. Екатерина мастер золотых рук!
            - generic [ref=e282]: Ольга, 2023
    - generic [ref=e284]:
      - generic [ref=e285]:
        - generic [ref=e286]:
          - paragraph [ref=e287]: Обучение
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
        - heading "г. Лида, ул. 7 Ноября, 8к1" [level=2] [ref=e364]
        - list [ref=e365]:
          - listitem [ref=e366]:
            - generic [ref=e371]: Остановка «Районная поликлиника», 244 м
          - listitem [ref=e372]:
            - generic [ref=e377]: Рядом есть парковка
          - listitem [ref=e378]:
            - generic [ref=e382]: Вт–Сб 11:00–20:00
        - link "Открыть на Яндекс Картах" [ref=e384] [cursor=pointer]:
          - /url: https://yandex.ru/maps/org/56931972974/
      - generic [ref=e388]:
        - link "Telegram katja_lami" [ref=e389] [cursor=pointer]:
          - /url: https://t.me/katja_lami
          - generic [ref=e390]: Telegram
          - generic [ref=e394]: katja_lami
        - link "WhatsApp +375 29 851-67-56" [ref=e395] [cursor=pointer]:
          - /url: https://wa.me/375298516756
          - generic [ref=e396]: WhatsApp
          - generic [ref=e399]: +375 29 851-67-56
        - link "Viber +375 29 851-67-56" [ref=e400] [cursor=pointer]:
          - /url: viber://chat?number=%2B375298516756
          - generic [ref=e401]: Viber
          - generic [ref=e404]: +375 29 851-67-56
        - link "Позвонить +375 29 851-67-56" [ref=e405] [cursor=pointer]:
          - /url: tel:375298516756
          - generic [ref=e406]: Позвонить
          - generic [ref=e409]: +375 29 851-67-56
        - link "Instagram ekarerina_bogatko_pm" [ref=e410] [cursor=pointer]:
          - /url: https://www.instagram.com/ekarerina_bogatko_pm
          - generic [ref=e411]: Instagram
          - generic [ref=e415]: ekarerina_bogatko_pm
    - generic [ref=e417]:
      - generic [ref=e419]:
        - paragraph [ref=e420]: Вопросы
        - heading "Коротко о главном" [level=2] [ref=e421]
      - generic [ref=e422]:
        - group [ref=e423]:
          - generic "Сколько стоит перманент бровей в Лиде?" [ref=e424] [cursor=pointer]
        - group [ref=e426]:
          - generic "Можно ли исправить старый или неудачный татуаж?" [ref=e427] [cursor=pointer]
        - group [ref=e429]:
          - generic "Консультация платная?" [ref=e430] [cursor=pointer]
        - group [ref=e432]:
          - generic "Где находится студия и когда работает?" [ref=e433] [cursor=pointer]
        - group [ref=e435]:
          - generic "Как записаться?" [ref=e436] [cursor=pointer]
        - group [ref=e438]:
          - generic "Есть ли обучение перманенту?" [ref=e439] [cursor=pointer]
  - contentinfo [ref=e441]:
    - generic [ref=e442]:
      - link "Студия Екатерины Богатко Перманентный макияж · Лида" [ref=e443] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e444]: Студия Екатерины Богатко
        - generic [ref=e445]: Перманентный макияж · Лида
      - paragraph [ref=e446]: © 2026 Студия Екатерины Богатко. Все права защищены.
```

# Test source

```ts
  1   | import { test, expect } from './fixtures';
  2   | 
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
> 71  |     expect(posleClipPath).toContain('inset(0 0 0 96%)');
      |                           ^ Error: expect(received).toContain(expected) // indexOf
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
  103 |     await page.touchscreen.tap(box.x + box.width * 0.5, box.y + box.height * 0.5);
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