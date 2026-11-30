# Аудит проекта bogatko-lida

## Общая архитектура

**Тип проекта:** Одностраничный лендинг (single-page application) на чистом HTML/CSS/JS  
**Размер:** 66 KB (index.html: 515 строк)  
**Статус:** Черновик (`robots: noindex`)  
**Деплой:** GitHub Pages (`https://maltode.github.io/chernovik/bogatko-lida/`)  

### Технологический стек
- **HTML5** — семантическая разметка
- **CSS3** — Custom Properties (CSS Variables), CSS Grid, Flexbox, `mask-image`, `clip-path`, `@font-face`
- **Vanilla JS (ES5/ES6)** — IntersectionObserver, Pointer Events, Clipboard API
- **Schema.org JSON-LD** — BeautySalon + FAQPage
- **Шрифты:** Cormorant Garamond (display) + Jost (UI) — 8 WOFF2 файлов
- **Изображения:** 23 файла .webp (все локальные)

---

## Карта страницы (13 секций)

| # | ID/Класс | Название | Тип контента |
|---|----------|----------|--------------|
| 1 | `.shapka` | Шапка / Навигация | Статичный UI |
| 2 | `.geroj` | Hero / Первый экран | Статичный + hero-изображение |
| 3 | `.polosa` | Полоса быстрых цен | Статичные данные (4 цены) |
| 4 | `#raboty` (`.svet`) | Было / Стало (слайдер) | **Интерактивный** — 5 пар фото |
| 5 | `#ceny` | Зоны и цены + Калькулятор | **Интерактивный** — 6 чекбоксов, сумма, WhatsApp/Telegram |
| 6 | `.galereya` | Галерея работ | Статичный (6 фото, CSS Grid) |
| 7 | `#master` (`.svet`) | О мастере | Статичный (фото + список услуг) |
| 8 | `#otzyvy` | Отзывы | Статичный (4 отзыва, рейтинг 4.7) |
| 9 | `#obuchenie` (`.svet`) | Обучение / Курсы | Статичный (3 курса, списки модулей) |
| 10 | `#kontakty` | Контакты / Как добраться | Статичный (адрес, карта, 5 каналов связи) |
| 11 | `#voprosy` (`.svet`) | FAQ (Вопросы) | **Интерактивный** — нативные `<details>` (6 вопросов) |
| 12 | `.podval` | Футер | Статичный (copyright, дисклеймер) |
| 13 | `.niz` | Мобильная sticky-панель | **Интерактивный** — CTA кнопка (только <768px) |

---

## Детальный аудит каждой секции

### 1. Шапка (`.shapka`)
- **Позиционирование:** `position: sticky; top: 0; z-index: 40`
- **Фон:** полупрозрачный с `backdrop-filter: blur(10px)`
- **Навигация:** 5 ссылок-якорей (`#raboty`, `#ceny`, `#master`, `#obuchenie`, `#kontakty`)
- **CTA:** кнопка «Записаться» → Telegram
- **Проблема:** На планшетах (768–1024px) меню скрывается (`display: none`), но мобильное меню (`.niz`) появляется только <768px. **Результат: нет навигации на планшетах.**

### 2. Hero (`.geroj`)
- **Раскладка:** CSS Grid `1.05fr .95fr`, `min-height: min(88vh, 820px)`
- **Типографика:** `h1` clamp(44px, 6.4vw, 84px), Cormorant Garamond
- **Акценты:** `<em>` в заголовке — цвет `--gold`
- **Факты:** 3 иконки + текст (рейтинг, часы, адрес)
- **Изображение:** `geroj.webp` (40.5 KB) с `mask-image` (двойной градиент + `mask-composite: intersect`)
- **Подпись:** абсолютно позиционированный блок `.podp` (скрыт на мобильном)

### 3. Полоса цен (`.polosa`)
- **Фон:** `--bg2` + границы сверху/снизу
- **Grid:** 4 колонки `repeat(4, 1fr)`
- **Данные:** 4 цены (хардкод в HTML, дублируют JSON-LD и калькулятор)

### 4. Было / Стало (`#raboty`)
- **Переключатель работ (`.vkl`):** 5 кнопок `role="tab"` с `aria-selected`
- **Данные:** в `<script type="application/json" id="dannye">` — массив `pary[5]` с путями к фото и описаниями
- **Слайдер (`.shtorka`):**
  - Два изображения: `.do` (было) + `.posle` (стало)
  - `.posle` обрезается через `clip-path: inset(0 0 0 var(--x, 50%))`
  - Разделитель `.rez` (2px линия) + ручка `.ruchка` (52px круг)
  - **Управление:** Pointer Events (`pointerdown/move/up/cancel`) + клавиатура (←/→, шаг 5%)
  - `touch-action: pan-y` для вертикального скролла
  - Подпись `#ba-podp` обновляется при смене работы
- **Доступность:** `role="slider"`, `aria-valuemin/max/now`, `aria-label`

### 5. Зоны и цены / Калькулятор (`#ceny`)
- **Карточки (`.zona`):** 6 статей в Grid `repeat(3, 1fr)` → `repeat(2, 1fr)` → `1fr`
- **Каждая карточка:** фото, заголовок, цена (`.cena`), описание, чекбокс
- **Чекбоксы:** кастомные через `appearance: none`, `:checked` рисует галочку через `::after`
- **Состояние `:has(input:checked)`** — золотая рамка карточки
- **Панель запроса (`.zapros`):**
  - `#itog` — сумма (формат: «от X Br» или «0 Br»)
  - `#spisok` — список выбранных зон через ` + `
  - Кнопки: WhatsApp (`#wa`) + Telegram (`#tg`)
- **JS логика:**
  - Сумма = сумма `data-cena` выбранных чекбоксов
  - Текст сообщения: «Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию: [зоны]. Когда есть свободное время?»
  - WhatsApp: `href = wa.me/...?text=encodeURIComponent(текст)`
  - Telegram: текст копируется в буфер (`navigator.clipboard.writeText`), ссылка просто открывает чат
  - `aria-live="polite"` на контейнере

### 6. Галерея (`.galereya`)
- **Grid:** `repeat(4, 1fr)` / `grid-auto-rows: 220px` / `gap: 16px`
- **Модификаторы:** `.v2` (`grid-row: span 2`), `.h2` (`grid-column: span 2`)
- **На мобильном:** `1fr 1fr` + `grid-auto-flow: dense`
- **Hover:** `transform: scale(1.04)` на фото
- **6 изображений** (g1–g5.webp)

### 7. О мастере (`#master`)
- **Grid:** `.85fr 1.15fr` → `1fr 1fr` → `1fr`
- **Фото:** `master.webp` (26 KB) в `figure` с `border-radius: var(--r2)`
- **Список:** 6 пунктов в 2 колонки → 1 колонка, иконки SVG + текст
- **Цитата:** `blockquote.citata` с левой границей `--goldd`

### 8. Отзывы (`#otzyvy`)
- **Рейтинг:** `4.7` (крупно, Cormorant) + «10 оценок на Яндекс Картах»
- **Карточки:** 4 `figure.otzyv` в 2 колонки → 1 колонка
- **Звёзды:** 5 inline SVG на отзыв (дублируются 4×5 = 20 раз)
- **Тексты:** имя + дата/город в `.kto`

### 9. Обучение (`#obuchenie`)
- **3 курса** в Grid `repeat(3, 1fr)` → `1fr`
- **Карточка (`.kurs`):** белый фон, заголовок, `.kogo` (формат/длительность), список модулей (4 пункта)
- **Иконки:** одинаковые SVG (галочка) в каждом `li`
- **Нижняя строка:** «Курсы от 450 Br» + кнопка «Узнать программу» → Telegram

### 10. Контакты (`#kontakty`)
- **Левая колонка:** адрес, 3 пункта (остановка, парковка, часы) + кнопка «Яндекс Карты»
- **Правая колонка (`.svyaz`):** 5 ссылок-кнопок (Telegram, WhatsApp, Viber, Tel, Instagram)
- **Hover:** рамка `--gold`

### 11. FAQ (`#voprosy`)
- **Нативные `<details>` / `<summary>`** — без JS
- **6 вопросов** (дублируют JSON-LD FAQPage)
- **Анимация стрелки:** `transform: rotate(45deg)` на `[open]`
- **Стили:** `border-bottom` на `details`, `padding` на `summary`

### 12. Футер (`.podval`)
- **Логотип** + дисклеймер про черновик, источники данных (Яндекс Карты, афиша студии)

### 13. Мобильная панель (`.niz`)
- **Только <768px:** `position: sticky; bottom: 0; z-index: 30`
- **Кнопка** на всю ширину → Telegram

---

## Механика ползунка «Было / Стало»

### Архитектура
```
.shtorka (relative, aspect-ratio: 1280/400)
  ├─ .do (absolute, inset: 0) — исходное фото
  ├─ .posle (absolute, inset: 0, clip-path: inset(0 0 0 var(--x)))
  ├─ .rez (absolute, left: var(--x), width: 2px) — разделитель
  ├─ .ruchka (absolute, left: var(--x), transform: translate(-50%,-50%)) — ручка
  ├─ .metka.m1 (left) — «Было»
  └─ .metka.m2 (right) — «Стало»
```

### CSS-переменная `--x`
- Диапазон: 4% – 96% (чтобы ручка не уходила за края)
- Обновляется через `sh.style.setProperty('--x', p + '%')`

### События
| Событие | Обработчик |
|---------|------------|
| `pointerdown` | `tyanu = true`, `setPointerCapture`, `poX(clientX)` |
| `pointermove` | если `tyanu` → `poX(clientX)` |
| `pointerup/cancel` | `tyanu = false` |
| `keydown` (←/→) | `setX(cur ± 5%)` |

### Смена работы (`.vkl button`)
- Клик → обновляем `aria-selected` у всех кнопок
- Берём `D.pary[+b.dataset.i]` → подменяем `src` у `.do` и `.posle`, `alt`, текст подписи
- Сброс `--x` на 50%

### Данные (5 пар)
| Индекс | Было | Стало | Описание |
|--------|------|-------|----------|
| 0 | p29-do.webp | p29-posle.webp | Перманент губ: бледный контур стал ровным и ярким |
| 1 | p21-do.webp | p21-posle.webp | Межресничка и стрелка с растушёвкой |
| 2 | p25-do.webp | p25-posle.webp | Синяя старая стрелка заменена на аккуратную новую |
| 3 | p26-do.webp | p26-posle.webp | Серо-синие брови перекрыты тёплым оттенком |
| 4 | p28-do.webp | p28-posle.webp | Жёсткий контур бровей стал мягче и естественнее |

---

## Расчёт стоимости (Калькулятор)

### Входные данные (6 чекбоксов)
| data-imya | data-cena (BYN) |
|-----------|-----------------|
| Брови | 290 |
| Губы | 290 |
| Веки | 190 |
| Исправить старый татуаж | 260 |
| Удаление татуажа | 80 |
| Ламинирование ресниц | 60 |

### Алгоритм
```javascript
function obnovit() {
  sum = 0; names = [];
  boxes.forEach(b => {
    if (b.checked) {
      sum += +b.dataset.cena;
      names.push(b.dataset.imya);
    }
  });
  itog.textContent = names.length ? 'от ' + sum + ' Br' : '0 Br';
  spisok.textContent = names.length ? names.join(' + ') : 'Консультация и эскиз бесплатно...';
  
  // WhatsApp
  wa.href = D.wa + '?text=' + encodeURIComponent(tekst(names));
  
  // Telegram — копирование в буфер
  tg.dataset.t = tekst(names);
}
```

### Формирование текста
```
"Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию" + 
(names.length ? ": " + names.join(", ").toLowerCase() : "") + 
". Когда есть свободное время?"
```

### Вывод
- **WhatsApp:** готовая ссылка с `text` параметром — работает сразу
- **Telegram:** текст в `data-t`, при клике — `navigator.clipboard.writeText()` (fallback: пустой catch)
- **Доступность:** `aria-live="polite"` на `.zapros`

---

## WhatsApp / Telegram сообщения

### WhatsApp (`#wa`)
- **База:** `https://wa.me/375298516756`
- **Параметр:** `?text=<encoded>`
- **Поведение:** Открывает чат с предзаполненным сообщением
- **Надежность:** Высокая (работает везде)

### Telegram (`#tg`)
- **База:** `https://t.me/katja_lami`
- **Механика:** Текст копируется в буфер обмена при клике
- **Проблема:** Нет `tg://` deep-link с текстом (Telegram Web API не поддерживает `?text=`)
- **Fallback:** `try/catch` — если Clipboard API недоступен (HTTP, старый браузер), тихо игнорируется
- **UX:** Пользователь должен вручную вставить (Ctrl+V) — неочевидно

---

## Адаптивное меню (проблема на планшетах)

### Брейкпоинты
| Диапазон | Навигация |
|----------|-----------|
| >1024px | `.menu` (5 ссылок) + кнопка CTA в шапке |
| 768–1024px | **`.menu { display: none }`** — навигации НЕТ |
| <768px | `.niz` (sticky bottom) — кнопка CTA на всю ширину |

### Код (CSS)
```css
@media (max-width: 1024px) { .menu { display: none } }
@media (max-width: 768px) { .niz { display: block } .shapka .btn { display: none } }
```

### Последствия
- На планшетах (iPad, Android tablets) пользователь **не может перейти к секциям** через меню
- Доступен только скролл или клик по якорям в контенте (нет)
- CTA в шапке тоже скрыт на <768px (дублируется в `.niz`)

### Решения для миграции
1. Гамбургер-меню на 768–1024px
2. Показывать `.menu` до 768px (ужать шрифт/отступы)
3. Дублировать навигацию в `.niz` на планшетах

---

## Анимации

### Появление блоков (`.rv` → `.rv.vid`)
- **Селектор:** `.rv { opacity: 0; transform: translateY(16px); transition: opacity .5s, transform .5s }`
- **Триггер:** `IntersectionObserver` с `rootMargin: '0px 0px -8% 0px'`
- **Fallback:** если нет `IntersectionObserver` → сразу `.vid`
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` — отключает все transitions

### Галерея hover
- `.galereya img { transition: transform .5s ease-out }`
- `figure:hover img { transform: scale(1.04) }`

### FAQ стрелка
- `summary svg { transition: transform .3s }`
- `details[open] summary svg { transform: rotate(45deg) }`

### Слайдер ручка
- `--x` меняется мгновенно (без transition) — плавность за счёт pointermove

### Кнопки
- `.btn:hover { transform: translateY(-2px); background: #ecd3a1 }`
- `.btn.kont:hover { background: rgba(226,196,138,.1) }`

### Плавный скролл
- `html { scroll-behavior: smooth; scroll-padding-top: 72px }` (высота шапки)

---

## FAQ

### Реализация
- Нативные `<details>` / `<summary>` — **нет JS**
- 6 вопросов в `.voprosy` (Grid `gap: var(--s1)`)
- Стили: `border-bottom` на `details`, `padding` на `summary`
- Стрелка: inline SVG, вращается на 45° при `[open]`

### Контент (дублирует JSON-LD FAQPage)
1. Сколько стоит перманент бровей в Лиде?
2. Можно ли исправить старый или неудачный татуаж?
3. Консультация платная?
4. Где находится студия и когда работает?
5. Как записаться?
6. Есть ли обучение перманенту?

---

## Schema.org (JSON-LD)

### BeautySalon (1-й скрипт)
- `@type: BeautySalon`
- `name, url, image, telephone, priceRange: "60–290 BYN"`
- `address` (PostalAddress: улица, город, регион, страна)
- `geo` (GeoCoordinates: lat 53.892285, lon 25.294299)
- `openingHoursSpecification` (Tue–Sat 11:00–20:00)
- `aggregateRating` (4.7, 10 ratings, 6 reviews)
- `sameAs` (Telegram, Instagram, Яндекс Карты)
- `makesOffer` — 6 Offers с ценами

### FAQPage (2-й скрипт)
- 6 Question/Answer пар
- **Рассинхрон:** тексты в JSON-LD чуть отличаются от HTML (коротче/длиннее)

---

## Соответствие фото

| Секция | Изображения | Назначение |
|--------|-------------|------------|
| Hero | geroj.webp | Фото мастера |
| Полоса | — | Только текст/цены |
| Было/Стало | 10 фото (5 пар pXX-do/posle.webp) | Слайдер сравнения |
| Зоны/цены | 6 фото (z-*.webp) | Карточки услуг |
| Галерея | 6 фото (g1–g5.webp) | Портфолио |
| О мастере | master.webp | Фото в студии |
| Отзывы | — | Только звёзды (SVG) |
| Обучение | — | Только иконки (SVG) |
| Контакты | — | Только иконки (SVG) |
| FAQ | — | Только иконки (SVG) |

**Всего:** 23 .webp файла

---

## Шрифты

### Используемые (в CSS `@font-face`)
| Семейство | Вес/Стиль | Файлы | Unicode-range |
|-----------|-----------|-------|---------------|
| `Cg` (Cormorant Garamond) | 600 normal | cyrillic + latin | U+0400-045F... + U+0000-00FF... |
| `Cg` | 500 italic | cyrillic + latin | те же |
| `Js` (Jost) | 400 normal | cyrillic + latin | те же |
| `Js` | 500 normal | cyrillic + latin | те же |

**Всего:** 8 WOFF2 файлов из `../fonts/`

### Неиспользуемые в папке fonts/
Остальные 70+ файлов (Raleway, Yeserva, EB Garamond, Mulish, Noto, Tenor, Lora, Forum, Prata, Geologica, Spectral, Oswald, Playfair, Russo One, Unbounded, Old Standard, JetBrains Mono, Manrope, Golos, Manrope и др.) — **не подключены** в index.html.

### Проблемы
- Нет `preload` для шрифтов (есть только для `geroj.webp`)
- `font-display: swap` — хорошо для CLS, но может вызвать FOUT
- Дублирование latin/cyrillic файлов — нормально для unicode-range

---

## Итоговая оценка качества

| Критерий | Оценка | Комментарий |
|----------|--------|-------------|
| **HTML семантика** | ⭐⭐⭐⭐⭐ | Отличная: section, article, figure, nav, header, footer, details |
| **CSS архитектура** | ⭐⭐⭐⭐ | Custom Properties, Grid/Flex, нет фреймворков, маски/клипы |
| **JS качество** | ⭐⭐⭐⭐ | IIFE, делегирование, IntersectionObserver, Pointer Events, доступность |
| **Доступность (a11y)** | ⭐⭐⭐⭐ | ARIA роли, aria-live, aria-selected, клавиатура, reduced motion |
| **Производительность** | ⭐⭐⭐ | WebP, lazy loading, preload hero, но нет preload шрифтов, og.png 444 KB |
| **SEO/Schema.org** | ⭐⭐⭐⭐ | BeautySalon + FAQPage, но `robots: noindex` |
| **Responsive** | ⭐⭐⭐ | 3 брейкпоинта, но **критический баг на планшетах** (нет меню) |
| **Контент/Данные** | ⭐⭐ | Дублирование цен (4 места), FAQ (2 места), жёсткий код |
| **Поддерживаемость** | ⭐⭐ | Инлайн SVG (20+ копий звезд), инлайн стили/скрипты, нет компонент |
| **Безопасность** | ⭐⭐⭐⭐ | `rel="noopener"` на внешних ссылках, нет форм/бэкенда |

**Итог:** **Качественный прототип/черновик** с современным стеком, хорошей доступностью и анимациями. Основные блокеры для продакшена: навигация на планшетах, дублирование данных, og.png, отсутствие preload шрифтов, Telegram UX.