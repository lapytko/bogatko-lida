# Карта страницы (PAGE_MAP)

## Иерархия страницы

```
<html lang="ru">
├── <head>
│   ├── Meta теги (charset, viewport, title, description, robots, theme-color)
│   ├── Open Graph (og:title, og:description, og:image)
│   ├── Preload: geroj.webp
│   ├── @font-face × 8 (Cormorant Garamond + Jost)
│   ├── CSS Variables (:root) — цвета, spacing, radius
│   ├── Global styles (reset, typography, utilities, components)
│   ├── Media queries (1024px, 768px)
│   └── JSON-LD × 2 (BeautySalon, FAQPage)
├── <body>
│   ├── <header class="shapka"> — Шапка
│   ├── <main>
│   │   ├── <section class="geroj"> — Hero (ID: нет, якорь нет)
│   │   ├── <div class="polosa"> — Полоса цен (не section)
│   │   ├── <section class="svet" id="raboty"> — Было/Стало
│   │   ├── <section id="ceny"> — Зоны и цены + Калькулятор
│   │   ├── <section> — Галерея (без ID/класса секции)
│   │   ├── <section class="svet" id="master"> — О мастере
│   │   ├── <section id="otzyvy"> — Отзывы
│   │   ├── <section class="svet" id="obuchenie"> — Обучение
│   │   ├── <section id="kontakty"> — Контакты
│   │   └── <section class="svet" id="voprosy"> — FAQ
│   ├── <footer class="podval"> — Футер
│   └── <div class="niz"> — Мобильная sticky панель (<768px)
│   ├── <script type="application/json" id="dannye"> — Данные слайдера
│   └── <script> — Основной JS
```

---

## Якоря и навигация

| Якорь (id) | Секция | В меню (.menu) | В футере | В мобильной панели (.niz) |
|------------|--------|----------------|----------|---------------------------|
| (нет) | Hero | — | — | — |
| (нет) | Полоса цен | — | — | — |
| `#raboty` | Было/Стало | ✅ «Работы» | — | — |
| `#ceny` | Зоны и цены | ✅ «Зоны и цены» | — | — |
| `#master` | О мастере | ✅ «О мастере» | — | — |
| `#obuchenie` | Обучение | ✅ «Обучение» | — | — |
| `#kontakty` | Контакты | ✅ «Контакты» | — | — |
| `#voprosy` | FAQ | — | — | — |

**Примечания:**
- Hero и Полоса цен не имеют ID → недоступны для прямой навигации
- FAQ (`#voprosy`) не в меню навигации
- Мобильная панель (`.niz`) содержит только CTA кнопку → Telegram, навигации нет

---

## Порядок секций (визуальный)

1. **Шапка** (sticky, всегда видна)
2. **Hero** — первый экран
3. **Полоса быстрых цен** — 4 цены в ряд
4. **Было / Стало** — интерактивный слайдер (5 работ)
5. **Зоны и цены** — 6 карточек + калькулятор + WhatsApp/Telegram
6. **Галерея** — 6 фото в мозаике
7. **О мастере** — фото + список услуг + цитата
8. **Отзывы** — рейтинг 4.7 + 4 отзыва
9. **Обучение** — 3 курса + цена от 450 Br
10. **Контакты** — адрес, карта, 5 каналов связи
11. **FAQ** — 6 вопросов (нативные details)
12. **Футер** — копирайт + дисклеймер
13. **Мобильная панель** (sticky bottom, только <768px)

---

## Responsive Breakpoints

### Брейкпоинты (2 основных)

```css
@media (max-width: 1024px) { ... }  /* Планшеты и меньше */
@media (max-width: 768px)  { ... }  /* Мобильные */
```

### Изменения по брейкпоинтам

| Компонент | >1024px | 768–1024px | <768px |
|-----------|---------|------------|--------|
| **Шапка .menu** | `display: flex` (5 ссылок) | `display: none` ❌ | `display: none` |
| **Шапка .btn (CTA)** | Видна | Видна | `display: none` |
| **Мобильная .niz** | `display: none` | `display: none` | `display: block` (sticky bottom) |
| **Hero .geroj .ob** | Grid 2 колонки | Grid 2 колонки | 1 колонка, фото first (order:-1) |
| **Hero .geroj-foto img** | mask-image (2 градиента) | mask-image (2 градиента) | mask-image (только низ) + aspect-ratio 4/4.2 |
| **Hero .podp** | Видна | Видна | `display: none` |
| **Полоса .ob** | 4 колонки | 2 колонки | 2 колонки |
| **Было/Стало .shtorka** | aspect-ratio 1280/400 | aspect-ratio 1280/400 | aspect-ratio 1280/560 |
| **Зоны .zony** | 3 колонки | 2 колонки | 1 колонка |
| **Зоны .zona img** | aspect-ratio 4/3 | aspect-ratio 4/3 | aspect-ratio 16/10 |
| **Калькулятор .zapros** | Grid 1.2fr 1fr | Grid 1.2fr 1fr | 1 колонка, кнопки stretch |
| **Галерея .galereya** | 4 колонки, rows 220px | 3 колонки | 2 колонки, rows 180px, dense |
| **Мастер .master** | .85fr 1.15fr | 1fr 1fr | 1 колонка, фото max-width 420px |
| **Мастер ul** | 2 колонки | 1 колонка | 1 колонка |
| **Отзывы .otzyvy** | 2 колонки | 2 колонки | 1 колонка |
| **Обучение .kursy** | 3 колонки | 1 колонка | 1 колонка |
| **Контакты .gde** | 2 колонки | 2 колонки | 1 колонка |
| **FAQ .voprosy summary** | font-size 26px | 26px | 22px |
| **Body font-size** | 18px | 18px | 17px |
| **Section padding** | var(--s7)=96px | 96px | var(--s6)=64px |

---

## CSS Variables (из :root)

```css
:root {
  /* Цвета */
  --bg: #0c1a1c;       /* Основной фон (тёмный) */
  --bg2: #13272a;      /* Вторичный фон (полоса, панели) */
  --panel: #18302f;    /* Карточки зон, отзывы */
  --line: rgba(226,196,138,.22); /* Границы, разделители */
  --ink: #f3ede2;      /* Основной текст (светлый) */
  --mut: #c7cfcb;      /* Приглушённый текст */
  --gold: #e2c48a;     /* Акцент (золотой) */
  --gold2: #c9a25a;    /* Акцент hover */
  --lt: #f5efe5;       /* Светлый фон (svet секции) */
  --lt2: #ebe3d5;      /* Светлый фон 2 */
  --tx: #1a2325;       /* Тёмный текст (на светлом) */
  --tx2: #3d4a4b;      /* Тёмный текст 2 */
  --teal: #1d4a4e;     /* Бирюзовый (master figure bg) */
  --goldd: #7a5a1f;    /* Тёмно-золотой (цитата, стрелки FAQ) */

  /* Spacing scale */
  --s1: 8px;  --s2: 16px;  --s3: 24px;  --s4: 32px;
  --s5: 48px; --s6: 64px;  --s7: 96px;

  /* Border radius */
  --r: 20px;   /* Малый (галерея, кнопки связей) */
  --r2: 28px;  /* Крупный (карточки зон, мастер, отзывы, курсы) */
}
```

### Цветовые темы секций
| Секция | Класс | Фон | Текст |
|--------|-------|-----|-------|
| Шапка | `.shapka` | `rgba(12,26,28,.92)` + blur | `--ink` / `--mut` |
| Hero | `.geroj` | `radial-gradient(...)` | `--ink` / `--mut` / `--gold` |
| Полоса | `.polosa` | `--bg2` | `--gold` / `--mut` |
| Было/Стало | (нет класса) | `--bg` | `--ink` / `--tx` / `--mut` |
| Зоны/Цены | (нет класса) | `--bg` | `--ink` / `--mut` / `--gold` |
| Галерея | (нет класса) | `--bg` | — |
| Мастер | `.svet` | `--lt` | `--tx` / `--tx2` / `--goldd` |
| Отзывы | (нет класса) | `--bg` | `--ink` / `--mut` / `--gold` |
| Обучение | `.svet` | `--lt` | `--tx` / `--tx2` / `--goldd` |
| Контакты | (нет класса) | `--bg` | `--ink` / `--mut` / `--gold` |
| FAQ | `.svet` | `--lt` | `--tx` / `--tx2` / `--goldd` |
| Футер | `.podval` | `--bg` | `--mut` |
| Моб. панель | `.niz` | `rgba(12,26,28,.94)` | `--ink` |

---

## Scroll Behavior

```css
html {
  scroll-behavior: smooth;
  scroll-padding-top: 72px;  /* Высота шапки */
}
```

- Якоря из меню плавно скроллят с отступом 72px (под шапкой)
- На мобильном (<768px) шапка ниже 72px (нет CTA), но padding остаётся

---

## IntersectionObserver (появление блоков)

```javascript
var io = new IntersectionObserver(callback, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
```

- **Селектор:** `.rv` (все анимируемые блоки)
- **Root margin:** `-8%` снизу — срабатывает чуть раньше входа в viewport
- **Эффект:** добавление класса `.vid` → `opacity: 1; transform: none`
- **Fallback:** если нет IntersectionObserver → сразу `.vid`
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` отключает всё

### Элементы с `.rv` (в порядке DOM)
1. `.zona` × 6 (карточки зон)
2. `.zapros` (панель калькулятора)
3. `.galereya figure` × 6
4. `master figure` (фото мастера)
5. `.otzyv` × 4 (карточки отзывов)
6. `.kurs` × 3 (карточки курсов)
7. (возможно другие — проверить DOM)

---

## Touch / Pointer Targets

| Элемент | Минимальная высота | Примечание |
|---------|-------------------|------------|
| `.btn` | 52px (44px в шапке) | WCAG 2.1 AA: 44×44px |
| `.vkl button` | 44px | Табы слайдера |
| `.zona label` (чекбокс) | 48px | Кастомный чекбокс 22×22px |
| `.ruchka` (слайдер) | 52×52px | Круг, `cursor: ew-resize` |
| `.svyaz a` | padding 24px (var(--s3)) | Кнопки контактов |
| `.niz .btn` | 100% ширины, 52px+ | Мобильная CTA |

---

## Z-Index Layers

| z-index | Элемент | Назначение |
|---------|---------|------------|
| 40 | `.shapka` | Sticky шапка поверх контента |
| 30 | `.niz` | Мобильная панель поверх контента |
| (auto) | `.shtorka .ruchka` | Ручка слайдера поверх фото |
| (auto) | `.geroj-foto .podp` | Подпись на фото героя |
| (auto) | `.shtorka .metka` | Метки «Было»/«Стало» |