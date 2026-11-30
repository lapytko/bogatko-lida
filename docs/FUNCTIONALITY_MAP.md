# Карта функциональности (FUNCTIONALITY_MAP)

## Обзор интерактивных систем

| # | Функция | Сложность | Технологии | Ключевые файлы/селекторы |
|---|---------|-----------|------------|--------------------------|
| 1 | Калькулятор услуг | Средняя | Vanilla JS, data-атрибуты, Clipboard API | `.zona input`, `#itog`, `#spisok`, `#wa`, `#tg` |
| 2 | Слайдер «Было/Стало» | Высокая | Pointer Events, CSS `clip-path`, CSS переменные | `.shtorka`, `.ruchka`, `.vkl button`, `#dannye` |
| 3 | WhatsApp/Telegram отправка | Низкая | URL构造, Clipboard API | `#wa`, `#tg`, `D.wa` |
| 4 | IntersectionObserver анимации | Низкая | IntersectionObserver API | `.rv`, `.vid` |
| 5 | Нативный FAQ (`<details>`) | Низкая | HTML5 `<details>`/`<summary>` | `.voprosy details` |
| 6 | Плавный скролл к якорям | Низкая | CSS `scroll-behavior` | `html` |
| 7 | Адаптивное меню / Мобильная панель | Низкая | CSS Media Queries | `.menu`, `.niz`, `@media` |
| 8 | Переключение табов слайдера | Низкая | Click events, `aria-selected` | `.vkl button` |

---

## 1. Калькулятор услуг

### Архитектура
```
HTML (6 чекбоксов с data-cena, data-imya)
    ↓ change event
JS: obnovit() → сумма + список имён
    ↓
DOM: #itog (сумма), #spisok (список)
    ↓
WhatsApp: #wa.href = wa.me + ?text=encodeURIComponent(текст)
    ↓
Telegram: #tg.dataset.t = текст → click → navigator.clipboard.writeText()
```

### Входные данные (жёстко в HTML)
| data-imya | data-cena (BYN) | Чекбокс |
|-----------|-----------------|---------|
| Брови | 290 | `<input type="checkbox" data-cena="290" data-imya="Брови">` |
| Губы | 290 | ... |
| Веки | 190 | ... |
| Исправить старый татуаж | 260 | ... |
| Удаление татуажа | 80 | ... |
| Ламинирование ресниц | 60 | ... |

### Алгоритм расчёта
```javascript
function obnovit() {
  var sum = 0, names = [];
  boxes.forEach(function(b) {
    if (b.checked) {
      sum += +b.dataset.cena;  // Приведение к числу
      names.push(b.dataset.imya);
    }
  });
  // Вывод суммы
  itog.textContent = names.length ? 'от ' + sum + ' Br' : '0 Br';
  // Вывод списка
  spisok.textContent = names.length 
    ? names.join(' + ') 
    : 'Консультация и эскиз бесплатно. Отметьте зоны выше, и здесь появится ориентир по цене.';
  // Формирование текста сообщения
  var t = 'Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию' 
    + (names.length ? ': ' + names.join(', ').toLowerCase() : '') 
    + '. Когда есть свободное время?';
  // WhatsApp — готовая ссылка
  wa.href = D.wa + '?text=' + encodeURIComponent(t);
  // Telegram — текст в data-атрибуте для копирования
  tg.dataset.t = t;
}
```

### Формула
- **Сумма:** Линейная сумма `data-cena` выбранных чекбоксов
- **Нет скидок, нет модификаторов, нет минимума/максимума**
- **Префикс «от »** — указывает на ориентировочность

### WhatsApp интеграция
- **URL:** `https://wa.me/375298516756?text=<encoded>`
- **Параметр `text`:** URL-encoded сообщение
- **Поведение:** Открывает WhatsApp Web/App с предзаполненным текстом
- **Надежность:** 100% (стандартный Web API)

### Telegram интеграция
- **URL:** `https://t.me/katja_lami` (без параметров)
- **Механика:** При клике на `#tg` → `navigator.clipboard.writeText(tg.dataset.t)`
- **Проблема:** Telegram Web не поддерживает `?text=` параметр
- **Fallback:** `try/catch` — если Clipboard API недоступен (HTTP, приватный режим, старый браузер) — тихо игнорируется
- **UX риск:** Пользователь не видит, что текст скопирован (нет уведомления). Должен сам вставить (Ctrl+V).
- **Рекомендация:** Добавить toast/уведомление «Текст скопирован», либо использовать `tg://msg?text=` (не работает в вебе).

### Доступность
- `aria-live="polite"` на `.zapros` — анонс изменений скринридерами
- Чекбоксы — нативные `<input type="checkbox">` с `label` — хорошая a11y
- **Проблема:** Нет `aria-describedby` связки между чекбоксом и панелью результата

### Состояния
| Состояние | UI | Данные |
|-----------|-----|--------|
| Пусто (иниц.) | `0 Br`, дефолтный текст | `sum=0, names=[]` |
| 1+ выбрано | `от XXX Br`, список через ` + ` | `sum>0, names=[...]` |
| Все выбрано | `от 1170 Br`, 6 элементов | `sum=1170` |

---

## 2. Слайдер «Было / Стало»

### Архитектура
```
Данные (#dannye JSON) → 5 пар фото + описаний
    ↓
Tabs (.vkl button[role="tab"]) → выбор пары
    ↓
DOM update: .do.src, .posle.src, .do.alt, .posle.alt, #ba-podp.textContent
    ↓
Slider (.shtorka) — CSS clip-path + ручка
    ↓
Pointer Events → --x CSS переменная (4-96%)
    ↓
Keyboard: ←/→ → шаг 5%
```

### Данные (`#dannye`)
```json
{
  "wa": "https://wa.me/375298516756",
  "pary": [
    {"a": "p29-do.webp", "b": "p29-posle.webp", "t": "Перманент губ: бледный контур стал ровным и ярким."},
    {"a": "p21-do.webp", "b": "p21-posle.webp", "t": "Межресничка и стрелка с растушёвкой."},
    {"a": "p25-do.webp", "b": "p25-posle.webp", "t": "Синяя старая стрелка заменена на аккуратную новую."},
    {"a": "p26-do.webp", "b": "p26-posle.webp", "t": "Серо-синие брови перекрыты тёплым оттенком."},
    {"a": "p28-do.webp", "b": "p28-posle.webp", "t": "Жёсткий контур бровей стал мягче и естественнее."}
  ]
}
```

### CSS механика
```css
.shtorka {
  position: relative;
  aspect-ratio: 1280/400;  /* 1280/560 на мобильном */
}
.do { position: absolute; inset: 0; }           /* Полное фото "Было" */
.posle { 
  position: absolute; inset: 0; 
  clip-path: inset(0 0 0 var(--x, 50%));        /* Показывает левую часть "Стало" */
}
.rez { position: absolute; left: var(--x); width: 2px; }  /* Разделитель */
.ruchka { position: absolute; left: var(--x); transform: translate(-50%,-50%); }  /* Ручка */
```

### Pointer Events (Drag)
```javascript
sh.addEventListener('pointerdown', ev => {
  tyanu = true;
  sh.setPointerCapture(ev.pointerId);  // Важно: захватываем указатель
  poX(ev.clientX);
});
sh.addEventListener('pointermove', ev => { if (tyanu) poX(ev.clientX); });
sh.addEventListener('pointerup', () => { tyanu = false; });
sh.addEventListener('pointercancel', () => { tyanu = false; });
```

**`poX(clientX)`** — пересчёт процента от левого края `.shtorka`:
```javascript
function poX(cx) {
  var r = sh.getBoundingClientRect();
  setX((cx - r.left) / r.width * 100);
}
```

**`setX(p)`** — кламп + обновление:
```javascript
function setX(p) {
  p = Math.max(4, Math.min(96, p));  // Не уходит за края ручки
  sh.style.setProperty('--x', p + '%');
  sh.querySelector('.ruchka').setAttribute('aria-valuenow', Math.round(p));
}
```

### Клавиатура (на ручке)
```javascript
sh.querySelector('.ruchka').addEventListener('keydown', ev => {
  var cur = parseFloat(getComputedStyle(sh).getPropertyValue('--x')) || 50;
  if (ev.key === 'ArrowLeft') { setX(cur - 5); ev.preventDefault(); }
  if (ev.key === 'ArrowRight') { setX(cur + 5); ev.preventDefault(); }
});
```

### Табы (`.vkl button`)
- `role="tab"`, `aria-selected="true/false"`, `data-i="0-4"`
- Клик → обновляем `aria-selected` у всех, берём `D.pary[+b.dataset.i]`, подменяем `src/alt`, сброс `--x=50%`

### Доступность (a11y)
| Аспект | Реализация |
|--------|------------|
| Роль слайдера | `role="slider"` на `.ruchka` |
| ARIA атрибуты | `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow="50"`, `aria-label="Сравнить было и стало"` |
| Клавиатура | ←/→ меняют `--x` на ±5% |
| Табы | `role="tab"`, `aria-selected`, `aria-controls` (нет, но есть связь через JS) |
| Подпись | `#ba-podp` обновляется, но не связано через `aria-describedby` |
| Touch | `touch-action: pan-y` — вертикальный скролл работает, горизонтальный — слайдер |

### Проблемы / Риски
1. **`clip-path: inset()` + `mask-composite`** — кроссбраузерность (Firefox/Safari могут отличаться)
2. **`pointerdown` + `setPointerCapture`** — не работает в старых браузерах (IE, старый Safari)
3. **Нет фолбэка для `pointer` событий** — на очень старых устройствах не будет работать drag
4. **`aspect-ratio`** — не поддерживается в старых браузерах (нужен padding-top хак)
5. **Сброс `--x` на 50% при смене таба** — хорошо, но нет анимации перехода

---

## 3. WhatsApp / Telegram формирование ссылок

### WhatsApp (`#wa`)
```javascript
wa.href = D.wa + '?text=' + encodeURIComponent(tekst(names));
```
- `D.wa = "https://wa.me/375298516756"` (из `#dannye`)
- `tekst(names)` — формирует сообщение
- **Результат:** Готовая рабочая ссылка, открывает чат с текстом

### Telegram (`#tg`)
```javascript
// При изменении чекбоксов:
tg.dataset.t = tekst(names);

// При клике:
tg.addEventListener('click', function() {
  try { 
    navigator.clipboard && navigator.clipboard.writeText(tg.dataset.t); 
  } catch(e) {}
});
```
- **Проблема:** `navigator.clipboard` требует HTTPS и пользовательского жеста (клик — ок)
- **Fallback:** Пустой `catch` — если не работает, ничего не происходит
- **UX:** Нет визуального подтверждения копирования

### Шаблон сообщения
```
"Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию" +
(names.length ? ": " + names.join(", ").toLowerCase() : "") +
". Когда есть свободное время?"
```

**Примеры:**
- Пусто: `Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию. Когда есть свободное время?`
- Брови + Губы: `Здравствуйте, Екатерина! Хочу записаться на бесплатную консультацию: брови, губы. Когда есть свободное время?`

---

## 4. IntersectionObserver анимации

### Конфигурация
```javascript
var io = 'IntersectionObserver' in window 
  ? new IntersectionObserver(function(es) {
      es.forEach(function(x) {
        if (x.isIntersecting) {
          x.target.classList.add('vid');
          io.unobserve(x.target);  // Однократно
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' })  // Срабатывает за 8% до входа
  : null;
```

### CSS анимация
```css
.rv { 
  opacity: 0; 
  transform: translateY(16px); 
  transition: opacity .5s ease-out, transform .5s ease-out; 
}
.rv.vid { 
  opacity: 1; 
  transform: none; 
}
@media (prefers-reduced-motion: reduce) {
  .rv { opacity: 1; transform: none; }  // Отключение для prefers-reduced-motion
}
```

### Элементы с `.rv` (в порядке DOM)
1. `.zona` × 6 (карточки зон)
2. `.zapros` (панель калькулятора)
3. `.galereya figure` × 6
4. `master figure` (фото мастера)
5. `.otzyv` × 4 (карточки отзывов)
6. `.kurs` × 3 (карточки курсов)
**Итого: 20 элементов**

### Fallback
```javascript
document.querySelectorAll('.rv').forEach(function(el) { 
  if (io) io.observe(el); else el.classList.add('vid'); 
});
```
- Если нет `IntersectionObserver` (IE, старый Safari) — сразу показываем

---

## 5. Нативный FAQ (`<details>`)

### Реализация
```html
<details>
  <summary>Вопрос?<svg>...</svg></summary>
  <p>Ответ...</p>
</details>
```

### CSS
```css
.voprosy details { border-bottom: 1px solid #d9ccb5; padding: var(--s2) 0; }
.voprosy summary { 
  cursor: pointer; 
  list-style: none; 
  display: flex; 
  justify-content: space-between; 
  gap: var(--s2); 
  font-family: 'Cg', serif; 
  font-size: 26px; 
  font-weight: 600; 
  line-height: 1.25; 
}
.voprosy summary::-webkit-details-marker { display: none; }  // Скрыть нативную стрелку
.voprosy summary svg { color: var(--goldd); transition: transform .3s ease-out; margin-top: 6px; }
.voprosy details[open] summary svg { transform: rotate(45deg); }  // Анимация открытия
.voprosy p { margin-top: var(--s1); color: var(--tx2); }
```

### Преимущества
- **Нет JS** — работает везде, включая отключённый JS
- **Нативная доступность** — скринридеры понимают `<details>`
- **Простота** — минимальный код

### Ограничения
- Нет анимации высоты (content появляется мгновенно)
- Стилизация `<summary>` ограничена (псевдоэлемент `::marker` не везде работает)
- Нет программного управления (нельзя открыть/закрыть из JS без манипуляций с `open` атрибутом)

---

## 6. Плавный скролл

### CSS
```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 72px;  /* Высота шапки */
}
```

### Якоря в меню
```html
<nav class="menu">
  <a href="#raboty">Работы</a>
  <a href="#ceny">Зоны и цены</a>
  <a href="#master">О мастере</a>
  <a href="#obuchenie">Обучение</a>
  <a href="#kontakty">Контакты</a>
</nav>
```

### Поведение
- Клик по ссылке → плавный скролл к секции
- Отступ 72px сверху (под шапкой)
- **На мобильном (<768px):** шапка ниже (нет CTA), но `scroll-padding-top: 72px` остаётся — может быть лишним отступом

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * { scroll-behavior: auto !important; }
}
```

---

## 7. Адаптивное меню / Мобильная панель

### Десктоп (>1024px)
```css
.menu { display: flex; gap: var(--s3); }  /* 5 ссылок */
.shapka .btn { display: inline-flex; }    /* CTA "Записаться" */
.niz { display: none; }
```

### Планшеты (768–1024px) — **ПРОБЛЕМА**
```css
@media (max-width: 1024px) {
  .menu { display: none; }  /* Меню СКРЫТО */
  .shapka .btn { display: inline-flex; }  /* CTA видна */
}
```
**Результат:** Нет навигации по якорям. Пользователь может только скроллить.

### Мобильные (<768px)
```css
@media (max-width: 768px) {
  .shapka .btn { display: none; }  /* CTA в шапке скрыта */
  .niz { 
    display: block; 
    position: sticky; 
    bottom: 0; 
    z-index: 30; 
    padding: var(--s1) var(--s2) calc(var(--s1) + env(safe-area-inset-bottom));
    background: rgba(12,26,28,.94);
    border-top: 1px solid var(--line);
  }
  .niz .btn { width: 100%; }  /* Кнопка на всю ширину */
}
```
- `.niz` — sticky панель снизу с одной кнопкой «Записаться на консультацию» → Telegram
- `env(safe-area-inset-bottom)` — поддержка notch/iPhone Home Indicator

### Навигация на мобильном
- **Нет** гамбургер-меню
- **Нет** навигации в `.niz`
- Пользователь должен скроллить вручную

---

## 8. Табы слайдера (`.vkl button`)

### HTML
```html
<div class="vkl" role="tablist" aria-label="Работы">
  <button type="button" role="tab" aria-selected="true" data-i="0">Губы</button>
  <button type="button" role="tab" aria-selected="false" data-i="1">Стрелки</button>
  <button type="button" role="tab" aria-selected="false" data-i="2">Старая стрелка</button>
  <button type="button" role="tab" aria-selected="false" data-i="3">Серые брови</button>
  <button type="button" role="tab" aria-selected="false" data-i="4">Брови</button>
</div>
```

### JS
```javascript
document.querySelectorAll('.vkl button').forEach(function(b) {
  b.addEventListener('click', function() {
    document.querySelectorAll('.vkl button').forEach(function(x) {
      x.setAttribute('aria-selected', x === b ? 'true' : 'false');
    });
    var p = D.pary[+b.dataset.i];
    dopo.src = p.a; posle.src = p.b; 
    dopo.alt = 'Было: ' + p.t; posle.alt = 'Стало: ' + p.t; 
    podp.textContent = p.t; 
    setX(50);  // Сброс слайдера в центр
  });
});
```

### Доступность
- `role="tablist"` на контейнере
- `role="tab"` на кнопках
- `aria-selected` управляется JS
- **Нет `aria-controls` / `id` на панелях** — связь неявная
- **Нет `tabindex` управления** — все кнопки в таб-ордере (хорошо для 5 элементов)

---

## Сводная таблица функциональности

| Функция | Сохранять при миграции? | Сложность порта | Приоритет | Заметки |
|---------|------------------------|-----------------|-----------|---------|
| Калькулятор услуг | ✅ Да | Средняя | Высокий | Бизнес-критично: лидогенерация |
| Слайдер «Было/Стало» | ✅ Да | Высокая | Высокий | Уникальная фича, портфолио |
| WhatsApp отправка | ✅ Да | Низкая | Высокий | Работает надежно |
| Telegram отправка | ⚠️ Улучшить | Низкая | Высокий | Добавить подтверждение копирования |
| IntersectionObserver анимации | ✅ Да | Низкая | Средний | Прогрессивное улучшение |
| Нативный FAQ (`<details>`) | ✅ Да | Низкая | Средний | Уже нативно, переносится 1:1 |
| Плавный скролл | ✅ Да | Низкая | Низкий | CSS-only |
| Адаптивное меню | 🔴 Исправить | Низкая | **Критично** | Нет навигации на планшетах |
| Табы слайдера | ✅ Да | Низкая | Средний | Часть слайдера |
| Мобильная sticky панель | ✅ Да | Низкая | Средний | Хороший UX паттерн |

---

## API / Внешние зависимости

| Сервис | Использование | Тип интеграции |
|--------|---------------|----------------|
| WhatsApp (`wa.me`) | Отправка предзаполненного сообщения | Deep link (GET) |
| Telegram (`t.me`) | Открытие чата + копирование текста | Deep link + Clipboard API |
| Viber (`viber://`) | Открытие чата | URI Scheme |
| Телефон (`tel:`) | Звонок | URI Scheme |
| Яндекс Карты | Открытие карточки студии | HTTPS ссылка |
| Instagram | Открытие профиля | HTTPS ссылка |
| GitHub Pages | Хостинг | Статический хостинг |

**Нет:** Аналитика, пиксели, формы с бэкендом, CMS, поиск, фильтры, корзина, авторизация.