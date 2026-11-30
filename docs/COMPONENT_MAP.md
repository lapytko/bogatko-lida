# Карта компонентов (COMPONENT_MAP)

## Каталог UI-компонентов

| # | Компонент | Селектор / Класс | Тип | Экземпляров |
|---|-----------|------------------|-----|-------------|
| 1 | Шапка | `.shapka` | Layout | 1 |
| 2 | Логотип | `.znak` | Brand | 2 (шапка + футер) |
| 3 | Навигация | `.menu` | Navigation | 1 |
| 4 | Кнопка primaria | `.btn` | Button | 8+ |
| 5 | Кнопка secondary | `.btn.kont` | Button | 4+ |
| 6 | Кнопка тёмная | `.btn.temn` | Button | 1 |
| 7 | Hero | `.geroj` | Section | 1 |
| 8 | Полоса цен | `.polosa` | Section | 1 |
| 9 | Ценовой пункт | `.polosa > div` | Data Item | 4 |
| 10 | Слайдер «Было/Стало» | `.shtorka` | Interactive | 1 |
| 11 | Переключатель работ | `.vkl button[role="tab"]` | Tabs | 5 |
| 12 | Карточка зоны | `.zona` | Card + Form | 6 |
| 13 | Кастомный чекбокс | `.zona input[type="checkbox"]` | Form Control | 6 |
| 14 | Панель калькулятора | `.zapros` | Widget | 1 |
| 15 | Итоговая сумма | `#itog` | Display | 1 |
| 16 | Список выбранных | `#spisok` | Display | 1 |
| 17 | WhatsApp кнопка | `#wa` | Action Link | 1 |
| 18 | Telegram кнопка | `#tg` | Action Link | 1 |
| 19 | Галерея | `.galereya` | Grid Gallery | 1 |
| 20 | Галерея элемент | `.galereya figure` | Figure | 6 |
| 21 | Мастер секция | `.master` | Section | 1 |
| 22 | Услуги мастера | `.master ul li` | List Item | 6 |
| 23 | Цитата | `.citata` | Quote | 1 |
| 24 | Отзывы сетка | `.otzyvy` | Grid | 1 |
| 25 | Карточка отзыва | `.otzyv` | Card | 4 |
| 26 | Звёзды рейтинга | `.zv svg` | Icon Group | 20 (5×4) |
| 27 | Рейтинг заголовок | `.reiting` | Display | 1 |
| 28 | Курс карточка | `.kurs` | Card | 3 |
| 29 | Курс модуль | `.kurs li` | List Item | 12 (4×3) |
| 30 | Контакты сетка | `.gde` | Grid | 1 |
| 31 | Контакт пункт | `.gde li` | List Item | 3 |
| 32 | Связь кнопка | `.svyaz a` | Action Link | 5 |
| 33 | FAQ аккордеон | `.voprosy details` | Disclosure | 6 |
| 34 | FAQ вопрос | `.voprosy summary` | Summary | 6 |
| 35 | Футер | `.podval` | Footer | 1 |
| 36 | Мобильная панель | `.niz` | Bottom Bar | 1 |
| 37 | Анимируемый блок | `.rv` | Utility | 20+ |
| 38 | Инлайн SVG иконка | `svg[aria-hidden="true"]` | Icon | 60+ |

---

## Детальная спецификация ключевых компонентов

### 1. Кнопка (`.btn`)

**Варианты (модификаторы):**
| Класс | Назначение | Фон | Текст | Border |
|-------|------------|-----|-------|--------|
| `.btn` (base) | Primary CTA | `--gold` | `#16191a` | none |
| `.btn:hover` | Hover | `#ecd3a1` | `#16191a` | — |
| `.btn.kont` | Secondary/Outline | `transparent` | `--ink` / `--tx` | `--line` / `#c9bba3` |
| `.btn.kont:hover` | Hover | `rgba(226,196,138,.1)` | — | — |
| `.btn.temn` | Dark (на светлом) | `--tx` | `--lt` | none |

**Пропсы (data-атрибуты / атрибуты):**
| Атрибут | Значение | Обязательный |
|---------|----------|--------------|
| `href` | URL (WhatsApp, Telegram, Tel, etc.) | Да |
| `target="_blank"` | Для внешних ссылок | Да (external) |
| `rel="noopener"` | Безопасность | Да (external) |
| `class` | Модификаторы: `kont`, `temn` | Нет |
| `style` | Инлайн (не используется) | Нет |

**CSS-классы:**
- Базовые: `.btn`, `.knopki` (обёртка flex-wrap gap)
- Состояния: `:hover`, `:focus` (нет явных стилей фокуса — риск a11y)

**JS-хуки:** Нет (чистые ссылки, кроме `#tg` — клик копирует в буфер)

---

### 2. Карточка зоны (`.zona`)

**Структура:**
```html
<article class="zona rv">
  <img src="..." alt="..." width="800" height="600" loading="lazy">
  <div class="vn">
    <div class="verh">
      <h3>Название</h3>
      <span class="cena">XXX Br</span>
    </div>
    <p>Описание...</p>
    <label>
      <input type="checkbox" data-cena="XXX" data-imya="Название">
      Добавить в запрос
    </label>
  </div>
</article>
```

**Пропсы (данные в HTML):**
| data-атрибут | На input | Тип | Пример |
|--------------|----------|-----|--------|
| `data-cena` | ✅ | number (BYN) | `290` |
| `data-imya` | ✅ | string | `"Брови"` |

**CSS-классы:**
- `.zona` — контейнер (flex column, panel bg, border, radius)
- `.zona:has(input:checked)` — золотая рамка (`border-color: var(--gold)`)
- `.vn` — внутренний контент (flex column, gap)
- `.verh` — заголовок + цена (flex justify-between)
- `.cena` — Cormorant, 30px, `--gold`
- `label` — кнопка-чекбокс (min-height 48px, radius 999px, border `--line`)
- `input` — скрыт (`appearance: none`), кастомный 22×22px, border `--gold`
- `input:checked` — фон `--gold`, галочка через `::after`

**Состояния:**
| Состояние | CSS селектор | Визуально |
|-----------|--------------|-----------|
| Default | `.zona` | Серная рамка, обычный чекбокс |
| Hover label | `.zona label:hover` | Нет явного hover |
| Focus input | `.zona input:focus` | Нет явного focus — **риск a11y** |
| Checked | `.zona:has(input:checked)` | **Золотая рамка** карточки |
| Checked input | `.zona input:checked` | Золотой фон + белая галочка |
| Disabled | Не используется | — |

**JS-хуки:**
- `change` на всех `.zona input` → `obnovit()`
- Читает `data-cena`, `data-imya`, `checked`

---

### 3. Слайдер «Было/Стало» (`.shtorka`)

**Структура:**
```html
<div class="shtorka" id="shtorka">
  <img class="do" src="..." alt="Было: ...">
  <img class="posle" src="..." alt="Стало: ...">
  <span class="metka m1">Было</span>
  <span class="metka m2">Стало</span>
  <span class="rez"></span>
  <button class="ruchka" role="slider" aria-label="..." aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">...</button>
</div>
```

**CSS-переменная:** `--x` (процент 4–96%), задаётся через `style.setProperty('--x', p + '%')`

**Стили:**
- `.do` — полное фото (z-index ниже)
- `.posle` — `clip-path: inset(0 0 0 var(--x))` — показывает левую часть
- `.rez` — линия 2px на границе (`left: var(--x)`)
- `.ruchka` — круг 52px, центрирован на границе (`left: var(--x)`, `transform: translate(-50%,-50%)`)
- `.metka` — метки сверху слева/справа

**JS API (внутренний):**
| Функция | Назначение |
|---------|------------|
| `setX(p)` | Установить % (clamp 4–96), обновить `--x`, `aria-valuenow` |
| `poX(clientX)` | Пересчитать % от `clientX` относительно `.shtorka` |
| `pointerdown/move/up/cancel` | Drag ручки |
| `keydown ←/→` | Шаг 5% |

**Переключатель работ (`.vkl button`):**
- `role="tab"`, `aria-selected="true/false"`, `data-i="0-4"`
- Клик → обновляет `src/alt` у `.do`/`.posle`, текст `#ba-podp`, сброс `--x=50%`

**Данные (из `#dannye`):**
```json
{
  "pary": [
    {"a": "p29-do.webp", "b": "p29-posle.webp", "t": "Перманент губ: бледный контур стал ровным и ярким."},
    {"a": "p21-do.webp", "b": "p21-posle.webp", "t": "Межресничка и стрелка с растушёвкой."},
    {"a": "p25-do.webp", "b": "p25-posle.webp", "t": "Синяя старая стрелка заменена на аккуратную новую."},
    {"a": "p26-do.webp", "b": "p26-posle.webp", "t": "Серо-синие брови перекрыты тёплым оттенком."},
    {"a": "p28-do.webp", "b": "p28-posle.webp", "t": "Жёсткий контур бровей стал мягче и естественнее."}
  ]
}
```

---

### 4. Панель калькулятора (`.zapros`)

**Структура:**
```html
<div class="zapros rv" aria-live="polite">
  <div>
    <h3>Ваш запрос</h3>
    <div class="itog" id="itog">0 Br</div>
    <p class="spisok" id="spisok">Консультация и эскиз бесплатно...</p>
  </div>
  <div class="knopki">
    <a class="btn" id="wa" href="...">WhatsApp</a>
    <a class="btn kont" id="tg" href="...">Telegram (текст скопируется)</a>
  </div>
</div>
```

**JS состояние:**
| Переменная | Элемент | Обновляется |
|------------|---------|-------------|
| `sum` | `#itog` | `names.length ? 'от ' + sum + ' Br' : '0 Br'` |
| `names[]` | `#spisok` | `names.join(' + ')` или дефолтный текст |
| `text` | `#wa.href` | `D.wa + '?text=' + encodeURIComponent(tekst(names))` |
| `text` | `#tg.dataset.t` | Для копирования в буфер |

**Функция `tekst(names)`:**
```javascript
'Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию' +
(names.length ? ': ' + names.join(', ').toLowerCase() : '') +
'. Когда есть свободное время?'
```

---

### 5. FAQ (`.voprosy details`)

**Нативная реализация — нет JS**

**Структура:**
```html
<details>
  <summary>Вопрос?<svg>...</svg></summary>
  <p>Ответ...</p>
</details>
```

**CSS:**
- `details` — `border-bottom: 1px solid #d9ccb5`, `padding: 16px 0`
- `summary` — `cursor: pointer`, `list-style: none`, `display: flex justify-content-between`, Cormorant 26px
- `summary::-webkit-details-marker { display: none }` — скрыть нативный маркер
- `summary svg` — `--goldd`, `transition: transform .3s`
- `details[open] summary svg` — `transform: rotate(45deg)`

**Состояния:**
| Состояние | Селектор | Визуально |
|-----------|----------|-----------|
| Closed | `details` | Только summary, граница снизу |
| Open | `details[open]` | Summary + `<p>` с ответом, стрелка повернута |
| Focus summary | `summary:focus` | Нет явного — **риск a11y** |

---

### 6. Анимируемый блок (`.rv`)

**Utility класс для IntersectionObserver**

**CSS:**
```css
.rv { opacity: 0; transform: translateY(16px); transition: opacity .5s ease-out, transform .5s ease-out }
.rv.vid { opacity: 1; transform: none }
@media (prefers-reduced-motion: reduce) { .rv { opacity: 1; transform: none } }
```

**JS:**
```javascript
var io = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('vid'); io.unobserve(x.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('vid'));
```

**Применяется к:** `.zona`×6, `.zapros`, `.galereya figure`×6, `master figure`, `.otzyv`×4, `.kurs`×3 = **20+ элементов**

---

### 7. Инлайн SVG иконки

**Паттерн:**
```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="..."/>
</svg>
```

**Группы иконок (уникальные path'ы):**
| Название | Где используется | Кол-во экземпляров |
|----------|------------------|-------------------|
| Звезда (5-ray) | `.fakty`, `.zv` (отзывы), `.polosa` нет | 1 + 20 = 21 |
| Часы | `.fakty` | 1 |
| Карта/핀 | `.fakty`, `.gde li` | 2 |
| Стрелка вниз (faq) | `.voprosy summary` | 6 |
| Галочка (check) | `.kurs li`, `.master li`, `.svyaz a span` | 12 + 6 + 5 = 23 |
| Telegram | Шапка, Hero, Запрос, Обучение, Контакты, Моб.панель | 6 |
| WhatsApp | Hero, Запрос, Контакты | 3 |
| Viber | Контакты | 1 |
| Телефон | Контакты | 1 |
| Instagram | Контакты | 1 |
| Яндекс Карты | Контакты | 1 |
| Парковка | `.gde li`, `.master li` | 2 |
| WiFi | `.master li` | 1 |
| Сертификат | `.master li` | 1 |
| Оплата | `.master li` | 1 |
| Обучение (штрих) | `#obuchenie .nadp svg` | 1 |
| Меню слайдера (ручка) | `.ruchka svg` | 1 |
| Навигация (стрелки) | `.btn` в Hero, `.btn.kont` в Hero | 2 |

**Проблема:** Много дубликатов (звезда 21 раз, галочка 23 раза, Telegram 6 раз) — нет спрайта/символов.

---

### 8. Логотип (`.znak`)

**Структура:**
```html
<a class="znak" href="#">
  <b>EKATERINA BOGATKO</b>
  <span>Перманентный макияж · Лида</span>
</a>
```

**Стили:**
- `text-decoration: none`, `flex-direction: column`, `line-height: 1.1`
- `b` — Jost 500 17px, `letter-spacing: .32em`, `--ink`
- `span` — 12px, `letter-spacing: .24em`, `text-transform: uppercase`, `--gold`, `margin-top: 4px`

**Экземпляры:** 2 (шапка + футер)

---

### 9. Мобильная панель (`.niz`)

**Только <768px:**
```css
.niz {
  display: block;
  position: sticky; bottom: 0; z-index: 30;
  padding: var(--s1) var(--s2) calc(var(--s1) + env(safe-area-inset-bottom));
  background: rgba(12,26,28,.94); border-top: 1px solid var(--line);
}
.niz .btn { width: 100% }
```

**Содержимое:** Одна кнопка `.btn` (100% ширины) → Telegram

---

## CSS Utility классы

| Класс | Назначение |
|-------|------------|
| `.ob` | Контейнер: `width: min(1200px, 100% - 32px); margin: 0 auto` |
| `.nadp` | Надпись-категория: uppercase, tracking, gold line before |
| `.svet` | Светлая тема секции: bg `--lt`, color `--tx` |
| `.mut` | Приглушённый текст: `--mut` / `--tx2` |
| `.melko` | Мелкий текст: 15px |
| `.knopki` | Flex обёртка кнопок: `flex-wrap: wrap; gap: var(--s2)` |
| `.verh` | Верх карточки: flex justify-between baseline |
| `.vn` | Внутренности карточки: flex column gap |
| `.fakty` | Факты в Hero: flex wrap gap |
| `.zag` | Заголовок секции: flex justify-between align-items-end |
| `.vkl` | Переключатель табов: flex wrap gap |
| `.rv` | Анимируемый при скролле (IntersectionObserver) |
| `.vid` | Видный (добавляется JS) |
| `.podp` | Подпись на фото (Hero, Было/Стало) |
| `.ba-podp` | Подпись под слайдером |
| `.primech` | Примечание под калькулятором |
| `.kogo` | Для кого курс (goldd, 15px, 500) |
| `.zv` | Звёзды рейтинга: flex gap 4px |
| `.kto` | Автор отзыва: mut, 15px |
| `.reiting` | Рейтинг заголовок: flex align-center gap |
| `.kursy-niz` | Низ секции обучения: flex justify-between |

---

## JS Хуки (селекторы для querySelector)

| Селектор | Назначение | В коде |
|----------|------------|--------|
| `#dannye` | JSON данные слайдера | `JSON.parse(...textContent)` |
| `.rv` | Элементы для анимации | `querySelectorAll('.rv')` |
| `#shtorka` | Слайдер контейнер | `getElementById('shtorka')` |
| `.do`, `.posle` | Фото слайдера | `querySelector('.do')` |
| `#ba-podp` | Подпись слайдера | `getElementById('ba-podp')` |
| `.vkl button` | Табы работ | `querySelectorAll('.vkl button')` |
| `.ruchka` | Ручка слайдера | `querySelector('.ruchka')` |
| `.zona input` | Чекбоксы калькулятора | `querySelectorAll('.zona input')` |
| `#itog`, `#spisok` | Вывод калькулятора | `getElementById` |
| `#wa`, `#tg` | Кнопки отправки | `getElementById` |
| `.ob` | Контейнеры (не используется в JS) | — |

---

## Состояния компонентов (Summary)

| Компонент | Default | Hover | Focus | Active/Checked | Open | Disabled |
|-----------|---------|-------|-------|----------------|------|----------|
| `.btn` | Gold bg | translateY(-2), lighter gold | **Нет** | — | — | — |
| `.btn.kont` | Transparent, gold border | rgba(gold,.1) bg | **Нет** | — | — | — |
| `.vkl button` | Transparent, gray border | — | — | `aria-selected=true` → tx bg, lt color | — | — |
| `.zona` | Panel bg, line border | — | — | **Checked** → gold border | — | — |
| `.zona input` | Transparent, gold border | — | **Нет** | Gold bg + checkmark | — | — |
| `.shtorka .ruchka` | White circle | — | — | Dragging (pointer capture) | — | — |
| `details` | Border bottom only | — | **Нет** | — | **Open** → shows `<p>`, rotates arrow | — |
| `.galereya img` | scale(1) | scale(1.04) | — | — | — | — |
| `.svyaz a` | Panel bg, line border | Gold border | — | — | — | — |
| `.niz .btn` | Full width primary | translateY(-2) | — | — | — | — |

**Критические пробелы a11y:** Отсутствуют явные `:focus-visible` стили для `.btn`, `.vkl button`, `.zona input`, `.ruchka`, `summary`, `.svyaz a`.