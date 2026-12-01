# Issues — Проблемы, выявленные при аудите

**Дата:** 2026-12-01  
**Проект:** bogatko-lida (Strapi 5 + Static Frontend)  
**Методология:** Аудит backend, frontend, API, админки, сопоставление с оригинальным макетом

---

## Critical (P0) — Блокируют запуск / работу CMS

### ISSUE-001: Все медиа-поля в API возвращают `null`
**Компоненты:** Backend (Media Library), API, Frontend  
**Описание:** Все поля типа `media` (heroImage, masterImage, logo, Service.image, PortfolioWork.beforeImage/afterImage, GalleryImage.image, TrainingCourse.image) возвращают `null`. Изображения не загружены в Media Library и не привязаны к записям.  
**Причина:** Сидирование (`seed-all.js`) создает записи без привязки медиа-файлов. Файлы лежат в `frontend/assets/images/` но не загружены в Strapi.  
**Влияние:** Frontend использует fallback изображения из `config.js` → CMS не управляет визуальным контентом.  
**Решение:** 
1. Загрузить все 23+ файлов в Media Library через админку или скрипт
2. Привязать каждый файл к соответствующей записи
3. Проверить, что API возвращает объекты медиа с `url`, `width`, `height`, `formats`

---

### ISSUE-002: Repeatable компоненты пустые (heroButtons, benefits, program)
**Компоненты:** Backend (Content Types), API, Frontend  
**Описание:** 
- `Homepage.heroButtons` — `[]` (должно быть 2 кнопки)
- `Homepage.benefits` — `[]` (должно быть 6 фич)
- `TrainingCourse.program` — `[]` (должно быть 12 items по 4 на курс)  
**Причина:** Сидирование не создает записи компонентов. `seed-all.js` пытается передать массивы объектов, но Strapi 5 требует создавать компоненты отдельно через `strapi.db.query('shared.component-name').create()` и ссылаться на их ID.  
**Влияние:** Hero CTA кнопки не управляются, фичи мастера не управляются, программы курсов не управляются.  
**Решение:** Переписать сидирование с правильным созданием компонентов или заполнить вручную через админку.

---

### ISSUE-003: Single Types возвращали 404 до сидирования
**Компоненты:** Backend (Content Manager), API  
**Описание:** До выполнения `seed-all.js` эндпоинты `/api/homepage` и `/api/site-setting` возвращали 404 Not Found.  
**Причина:** В Strapi 5 Single Types должны иметь опубликованную запись (`publishedAt` не null). Пустая БД = нет записи = 404.  
**Влияние:** При чистом деплое без сидирования CMS не работает.  
**Решение:** 
1. Включить создание Single Types в deploy/migration скриптах
2. Или создать их вручную при первом деплое
3. Добавить проверку в CI/CD

---

### ISSUE-004: Отсутствует поле `layout` в GalleryImage для мозаичной сетки
**Компоненты:** Backend (Schema), Frontend (renderGallery.js)  
**Описание:** Оригинальный макет использует CSS Grid с модификаторами `.v2` (span 2 rows) и `.h2` (span 2 cols). В модели `GalleryImage` нет поля для хранения этого layout.  
**Причина:** При проектировании схемы не учтен layout фото.  
**Влияние:** Галерея не может управляться полностью — layout жестко зашит в fallback.  
**Решение:** Добавить поле `layout` в `gallery-image` schema:
```json
"layout": {
  "type": "enumeration",
  "enum": ["default", "v2", "h2"],
  "default": "default",
  "required": false
}
```

---

### ISSUE-005: UID поле (slug) у Service не генерируется
**Компоненты:** Backend (Schema), API  
**Описание:** В API ответе `Service.slug` = `null` для всех 6 записей. В схеме: `"slug": { "type": "uid", "targetField": "name", "required": true }`.  
**Причина:** При создании через `strapi.db.query().create()` UID может не автогенерироваться если не вызван правильный сервис.  
**Влияние:** Нет красивых URL для услуг, невозможно сделать детальные страницы.  
**Решение:** Проверить создание через `strapi.service('api::service.service').create()` или заполнить вручную.

---

## High (P1) — Серьезно влияют на качество / функциональность

### ISSUE-006: Нет rate limiting на API
**Компоненты:** Backend (Middleware)  
**Описание:** В `config/middlewares.js` отсутствует `strapi::rateLimit`.  
**Влияние:** Уязвимость к DDoS/abuse, нет защиты от перегрузки.  
**Решение:** Добавить после CORS:
```javascript
{
  name: 'strapi::rateLimit',
  config: { max: 100, interval: 60000 }
}
```

---

### ISSUE-007: CORS ограничен только localhost
**Компоненты:** Backend (Middleware)  
**Описание:** `origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000']` — нет продакшн доменов.  
**Влияние:** На продакшене frontend не сможет обращаться к API.  
**Решение:** Добавить продакшн домены через env переменную или в `config/middlewares.js` для production среды.

---

### ISSUE-007: Хардкод текстов в HTML (дублирование контента)
**Компоненты:** Frontend (index.html), CMS Coverage  
**Описание:** 18 элементов контента зашиты в HTML/JS и не управляются через CMS:
- Подзаголовки секций, инструкции, дисклеймеры
- JSON-LD схемы (BeautySalon, FAQPage) дублируют контент
- Полоса цен дублирует калькулятор
- Мета-теги в `<head>` статичны  
**Влияние:** Изменение текста требует правки кода + риск рассинхрона JSON-LD.  
**Решение:** Постепенно перенести в CMS (Homepage, SiteSettings, Components) и генерировать JSON-LD динамически.

---

### ISSUE-008: JSON-LD не генерируется динамически
**Компоненты:** Frontend, SEO  
**Описание:** Два `<script type="application/ld+json">` блока в `<head>` — статичны. Данные дублируют CMS контент но могут рассинхронизироваться.  
**Влияние:** SEO риск — поисковики видят старые/неверные данные.  
**Решение:** Удалить статичные блоки, генерировать на frontend из загруженных CMS данных или через meta-фреймворк.

---

### ISSUE-009: Отсутствует Twitter Card мета-теги
**Компоненты:** Frontend (index.html)  
**Описание:** Нет `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.  
**Влияние:** Плохие превью в Twitter/X.  
**Решение:** Добавить теги в `index.html` или генерировать из SEO компонента.

---

### ISSUE-010: og.png — 444 KB (слишком большой)
**Компоненты:** Frontend (assets/images/og.png)  
**Описание:** Open Graph изображение 444,265 байт. Рекомендация <300 KB, идеально <100 KB.  
**Влияние:** Медленная загрузка превью в мессенджерах/соцсетях.  
**Решение:** Оптимизировать через sharp/imagemin/squoosh до 1200×630px, 80-150 KB, WebP/AVIF.

---

### ISSUE-011: Навигация на планшетах (768–1024px) отсутствует
**Компоненты:** Frontend (CSS)  
**Описание:** `@media (max-width: 1024px) { .menu { display: none } }` скрывает меню, но `.niz` показывается только `<768px`.  
**Влияние:** На планшетах нет никакой навигации.  
**Решение:** Изменить брейкпоинт на `max-width: 1023px` или добавить гамбургер-меню для 768–1024px.

---

### ISSUE-012: Нет фокус-стилей (:focus-visible) — a11y
**Компоненты:** Frontend (CSS)  
**Описание:** 28+ интерактивных элементов без видимого фокуса (кнопки, табы, чекбоксы, слайдер, FAQ summary, ссылки контактов, меню).  
**Влияние:** Нарушение WCAG 2.1 AA, неудобство клавиатурной навигации.  
**Решение:** Добавить глобальные или компонентные `:focus-visible` стили с `--gold` outline.

---

### ISSUE-013: Telegram кнопка — нет UX подтверждения копирования
**Компоненты:** Frontend (calculator.js, renderHero.js, renderTraining.js)  
**Описание:** При клике на Telegram кнопку текст копируется в буфер (`navigator.clipboard.writeText`) но нет визуального подтверждения. Silent fail в `catch`.  
**Влияние:** Пользователь не знает, что текст скопирован, должен вручную вставить.  
**Решение:** Добавить toast/уведомление "Текст скопирован, вставьте в чат (Ctrl+V)".

---

### ISSUE-014: Инлайн SVG дубликаты (60+ копий, ~20 KB HTML)
**Компоненты:** Frontend (index.html)  
**Описание:** 18 уникальных иконок, 60+ инлайн экземпляров. Звезда 21 раз, галочка 23 раза, Telegram 6 раз.  
**Влияние:** Размер HTML, нет кэширования, сложность поддержки.  
**Решение:** Создать SVG Sprite (`<symbol id="icon-star">`) или компонентную систему иконок.

---

## Medium (P2) — Улучшения качества кода / архитектуры

### ISSUE-015: Жесткая сетка галереи (CSS Grid с модификаторами)
**Компоненты:** Frontend (CSS)  
**Описание:** `.galereya` использует `grid-template-columns: repeat(4, 1fr)` с модификаторами `.v2`/`.h2`. На мобильном `grid-auto-flow: dense` меняет визуальный порядок.  
**Влияние:** При изменении количества фото ломается компоновка. Сложно портировать на React/Vue.  
**Решение:** Использовать Masonry библиотеку или CSS Columns, хранить layout в CMS.

---

### ISSUE-016: mask-image кроссбраузерность (Hero, слайдер)
**Компоненты:** Frontend (CSS)  
**Описание:** Hero использует `mask-composite: intersect` (standard) / `source-in` (webkit). Firefox/Safari могут отображать по-разному.  
**Влияние:** Визуальные баги в разных браузерах.  
**Решение:** Тестировать в Chrome, Firefox, Safari, Safari iOS. Рассмотреть замену на SVG `<mask>`.

---

### ISSUE-017: Отсутствует preload шрифтов
**Компоненты:** Frontend (index.html)  
**Описание:** Есть `preload` для `geroj.webp` но нет для шрифтов (Cormorant Garamond 600, Jost 400).  
**Влияние:** FOUT/FOIT, хуже CLS и FCP.  
**Решение:** Добавить 4-8 `<link rel="preload" as="font" type="font/woff2" crossorigin>` для критических шрифтов.

---

### ISSUE-018: aspect-ratio без фолбэка
**Компоненты:** Frontend (CSS)  
**Описание:** Используется `aspect-ratio` без `padding-top` хака для старых браузеров.  
**Влияние:** Ломается верстка в старых Safari/Chrome.  
**Решение:** Добавить фолбэк или использовать `@supports`.

---

### ISSUE-019: backdrop-filter без @supports
**Компоненты:** Frontend (CSS)  
**Описание:** Шапка использует `backdrop-filter: blur(10px)` без фолбэка для Firefox <70, Safari <14.  
**Влияние:** Прозрачная шапка без блюра в старых браузерах.  
**Решение:** Обернуть в `@supports (backdrop-filter: blur(10px))`.

---

### ISSUE-020: Нет favicon.ico, apple-touch-icon, manifest.json
**Компоненты:** Frontend (public/)  
**Описание:** Базовые PWA/SEO ассеты отсутствуют.  
**Влияние:** Неполный аудит SEO, нет иконки в закладках/домашнем экране.  
**Решение:** Сгенерировать и добавить.

---

### ISSUE-021: robots: noindex в продакшене
**Компоненты:** Frontend (index.html)  
**Описание:** `<meta name="robots" content="noindex">` — для черновика OK, для продакшена нужно убрать.  
**Влияние:** Сайт не индексируется поисковиками.  
**Решение:** Убрать перед деплоем продакшена, добавить `sitemap.xml`.

---

### ISSUE-022: Дата в футере хардкод (29.11.2026)
**Компоненты:** Frontend (index.html)  
**Описание:** `<p class="melko mut">Черновик сайта, 29.11.2026...</p>` — дата не обновляется.  
**Влияние:** Устаревшая информация.  
**Решение:** Сделать динамической (JS `new Date().getFullYear()`) или убрать.

---

### ISSUE-023: scroll-padding-top: 72px фиксирован
**Компоненты:** Frontend (CSS)  
**Описание:** На мобильном (<768px) шапка ниже (нет CTA), но отступ 72px остается.  
**Влияние:** Лишний отступ при скролле к якорям на мобильном.  
**Решение:** Адаптивный `scroll-padding-top` через CSS переменные или media queries.

---

## Low (P3) — Технический долг / Nice to have

### ISSUE-024: Встроенные стили/скрипты (66 KB HTML)
**Компоненты:** Frontend (index.html)  
**Описание:** Весь CSS и JS инлайн в HTML. При миграции на SSR/SSG нужно вынести в отдельные файлы для кэширования.  
**Решение:** При миграции вынести в `.css`/`.js` файлы.

---

### ISSUE-025: Нет обработки ошибок загрузки фото (onerror)
**Компоненты:** Frontend (HTML/JS)  
**Описание:** У `<img>` нет `onerror` фолбэка для WebP.  
**Решение:** Добавить `onerror="this.src='fallback.jpg'"` или JS обработку.

---

### ISSUE-026: Hardcoded URL в JSON-LD и preload
**Компоненты:** Frontend (index.html)  
**Описание:** `https://maltode.github.io/chernovik/bogatko-lida/` в 3+ местах.  
**Влияние:** При смене домена ломаются OG, JSON-LD, preload.  
**Решение:** Использовать относительные URL или переменную окружения.

---

### ISSUE-027: Тестовые селекторы brittle
**Компоненты:** E2E Tests (e2e/tests/)  
**Описание:** Селекторы `.vkl button`, `.shtorka .do`, `data-imya` на русском.  
**Решение:** Добавить `data-testid` атрибуты.

---

### ISSUE-028: Отсутствует сортировка drag-and-drop в админке
**Компоненты:** Backend (Admin Panel)  
**Описание:** Strapi 5 не имеет нативного drag-and-drop для коллекций. Используется `sortOrder` integer.  
**Решение:** Установить `strapi-plugin-sortable` или сделать кастомное расширение.

---

### ISSUE-029: Preview paths не работают для статического frontend
**Компонentes:** Backend (config/admin.js)  
**Описание:** Preview для Service/Portfolio/Training ведет на несуществующие страницы статического сайта.  
**Решение:** Убрать paths для коллекций или реализовать детальные страницы.

---

### ISSUE-030: Невынесенные шрифты в папке fonts/ (70+ файлов)
**Компоненты:** Frontend (assets/fonts/)  
**Описание:** Используются только 8 WOFF2 файлов (Cormorant Garamond + Jost). Остальные 70+ не подключены.  
**Решение:** Удалить неиспользуемые или вынести в отдельный репозиторий.

---

## Summary by Priority

| Priority | Count | Issues |
|----------|-------|--------|
| **Critical (P0)** | 5 | ISSUE-001 — ISSUE-005 |
| **High (P1)** | 10 | ISSUE-006 — ISSUE-014 |
| **Medium (P2)** | 9 | ISSUE-015 — ISSUE-023 |
| **Low (P3)** | 7 | ISSUE-024 — ISSUE-030 |
| **Total** | **31** | |

---

## Рекомендуемый порядок исправления

### Этап 1: Данные и CMS (P0)
1. ISSUE-001 — Загрузить все изображения в Media Library, привязать к записям
2. ISSUE-002 — Заполнить repeatable компоненты (heroButtons, benefits, program)
3. ISSUE-003 — Обеспечить создание Single Types при деплое
4. ISSUE-004 — Добавить поле `layout` в GalleryImage
5. ISSUE-005 — Исправить генерацию slug для Services

### Этап 2: Безопасность и продакшен-готовность (P1)
6. ISSUE-006 — Добавить rate limiting
7. ISSUE-007 — Настроить CORS для продакшена
8. ISSUE-011 — Исправить навигацию на планшетах
9. ISSUE-012 — Добавить :focus-visible стили
10. ISSUE-009 — Добавить Twitter Card теги
11. ISSUE-010 — Оптимизировать og.png

### Этап 3: Контент и SEO (P1)
12. ISSUE-008 — Убрать статичные JSON-LD, генерировать динамически
13. ISSUE-013 — Добавить UX подтверждение для Telegram копирования

### Этап 4: Архитектура frontend (P2)
14. ISSUE-014 — Вынести SVG в спрайт/компоненты
15. ISSUE-015 — Рефакторить галерею (Masonry/Columns)
16. ISSUE-016 — Протестировать/исправить mask-image кроссбраузерность
17. ISSUE-017 — Добавить preload шрифтов
18. ISSUE-018/019/020/021/022/023 — CSS/HTML исправления

### Этап 5: Технический долг (P3)
19. ISSUE-024 — Вынести CSS/JS в файлы при миграции
20. ISSUE-025 — Добавить onerror для изображений
21. ISSUE-026 — Убрать hardcoded URL
22. ISSUE-027 — Добавить data-testid
23. ISSUE-028 — Установить sortable plugin
24. ISSUE-029 — Исправить preview paths
25. ISSUE-030 — Очистить fonts/