# CMS Audit — Текущая архитектура Strapi 5

**Дата аудита:** 2026-12-01  
**Версия Strapi:** 5.64.0  
**База данных:** SQLite (dev) / PostgreSQL/MySQL (prod)  
**Статус:** Backend запускается, API работает после сидирования

---

## 1. Фактическая архитектура CMS

### 1.1 Content Types (Single Types)

| Content Type | API ID | Draft & Publish | Статус |
|--------------|--------|-----------------|--------|
| Homepage | `homepage` | ✅ Enabled | Работает после сидирования |
| Site Settings | `site-setting` | ✅ Enabled | Работает после сидирования |

**Поля Homepage (актуальные, из schema.json):**
- `heroTitle` (string, required, max:100)
- `heroDescription` (string, max:500)
- `heroImage` (media, single, optional)
- `heroButtons` (component: `shared.hero-button`, repeatable)
- `rating` (decimal, min:0, max:5)
- `masterName` (string, max:80)
- `masterDescription` (richtext)
- `masterImage` (media, single, optional)
- `masterQuote` (string, max:500)
- `benefits` (component: `shared.feature`, repeatable)
- `sectionTitles` (component: `shared.section-titles`, required)
- `seo` (component: `shared.seo`)

**Поля Site Settings (актуальные, из schema.json):**
- `studioName` (string, required, max:100)
- `contact` (component: `shared.contact`, required)
- `socialLinks` (component: `shared.social-links`)
- `logo` (media, single, optional)
- `copyrightText` (string, max:200)
- `seo` (component: `shared.seo`)

### 1.2 Content Types (Collection Types)

| Content Type | API ID | Draft & Publish | Default Sort | Статус |
|--------------|--------|-----------------|--------------|--------|
| Service | `service` | ✅ | sortOrder:asc, name:asc | Работает |
| Portfolio Work | `portfolio-work` | ✅ | sortOrder:asc | Работает |
| Gallery Image | `gallery-image` | ✅ | sortOrder:asc | Работает |
| Review | `review` | ✅ | sortOrder:asc, reviewDate:desc | Работает |
| Training Course | `training-course` | ✅ | sortOrder:asc | Работает |
| FAQ | `faq` | ✅ | sortOrder:asc | Работает |

### 1.3 Components (Shared)

| Component | Repeatable | Используется в | Статус |
|-----------|------------|----------------|--------|
| `shared.seo` | ❌ | Homepage, Site Settings | Определен |
| `shared.contact` | ❌ | Site Settings | Определен |
| `shared.coordinates` | ❌ | Contact (nested) | Определен |
| `shared.social-links` | ❌ | Site Settings | Определен |
| `shared.hero-button` | ✅ | Homepage.heroButtons | Определен |
| `shared.feature` | ✅ | Homepage.benefits | Определен |
| `shared.program-item` | ✅ | Training Course.program | Определен |
| `shared.section-titles` | ❌ | Homepage.sectionTitles | Определен |

### 1.4 Custom Controllers / Services / Routes

Все контроллеры и сервисы используют **core factories** (минимальная логика):

```javascript
// Пример (все одинаковые):
const { createCoreController } = require('@strapi/strapi').factories;
module.exports = createCoreController('api::homepage.homepage');
```

**Custom Routes** — только GET эндпоинты с `auth: false`:
- `/api/homepage` → `homepage.find`
- `/api/site-setting` → `site-setting.find`
- `/api/services` → `service.find`
- `/api/services/:id` → `service.findOne`
- Аналогично для остальных коллекций

### 1.5 Middleware & Plugins

**Middleware (config/middlewares.js):**
- `strapi::errors`
- `strapi::security`
- `strapi::cors` (origins: localhost:3000, localhost:5173, 127.0.0.1:3000)
- `strapi::poweredBy`
- `strapi::logger`
- `strapi::query`
- `strapi::body` (limits: 256kb, maxFileSize: 10MB)
- `strapi::session`
- `strapi::favicon`
- `strapi::public`

**Plugins (config/plugins.js):**
- `upload` (local, 10MB, jpeg/png/webp/avif, breakpoints настроены)
- `users-permissions` (JWT secret из env)
- `i18n` (только `ru`, defaultLocale: `ru`)

### 1.6 Database Configuration

**Development (SQLite):**
```javascript
client: 'sqlite',
connection: { filename: '.tmp/data.db' },
useNullAsDefault: true
```

**Production (PostgreSQL/MySQL):**
```javascript
client: env('DATABASE_CLIENT', 'postgres'),
connection: {
  host: env('DATABASE_HOST', '127.0.0.1'),
  port: env.int('DATABASE_PORT', 5432),
  database: env('DATABASE_NAME', 'bogatko_cms'),
  user: env('DATABASE_USER', 'strapi'),
  password: env('DATABASE_PASSWORD', 'strapi'),
  ssl: env.bool('DATABASE_SSL', false),
  schema: env('DATABASE_SCHEMA', 'public')
}
```

---

## 2. Состояние данных (после сидирования)

### 2.1 Homepage API Response (проверено)
```json
{
  "data": {
    "id": 1,
    "heroTitle": "Брови, губы и стрелки, которые не нужно рисовать по утрам",
    "heroDescription": "Екатерина, мастер-инструктор...",
    "rating": 4.7,
    "masterName": "Екатерина",
    "masterDescription": "...",
    "masterQuote": "«Катерина прислушивается...»",
    "heroImage": null,
    "heroButtons": [],
    "masterImage": null,
    "benefits": [],
    "sectionTitles": { "servicesTitle": "Зоны и цены", ... },
    "seo": { "metaTitle": "...", "metaDescription": "...", "noIndex": false }
  }
}
```

**Проблемы:** `heroImage`, `masterImage`, `heroButtons`, `benefits` — все `null`/пустые массивы.

### 2.2 Site Settings API Response (проверено)
```json
{
  "data": {
    "id": 1,
    "studioName": "Студия Екатерины Богатко",
    "contact": { "phone": "+375 29 851-67-56", "address": "...", ... },
    "socialLinks": { "telegramUrl": "...", "instagramUrl": "...", ... },
    "logo": null,
    "copyrightText": "© 2026...",
    "seo": { ... }
  }
}
```

**Проблемы:** `logo` — `null`.

### 2.3 Collection Types — изображения отсутствуют

| Content Type | Records | Images | Проблема |
|--------------|---------|--------|----------|
| Service | 6 | 0 | `image: null` у всех |
| Portfolio Work | 5 | 0 | `beforeImage: null`, `afterImage: null` |
| Gallery Image | 5 | 0 | `image: null` |
| Review | 4 | N/A | OK (нет изображений в модели) |
| Training Course | 3 | 0 | `image: null`, `program: []` |
| FAQ | 6 | N/A | OK |

**Training Course.program** — пустые массивы (компоненты `program-item` не создались при сидировании).

---

## 3. Административная панель

### 3.1 Доступность
- Admin UI: `http://localhost:1337/admin` — **загружается**
- Preview URLs настроены (frontend: `http://localhost:3000`)

### 3.2 Потенциальные причины пустой страницы редактирования

| Причина | Вероятность | Примечание |
|---------|-------------|------------|
| Отсутствие записей в БД (пустые single types) | 🔴 **Высокая** | Single types создаются только через сидирование или вручную |
| Не настроены права доступа Public/Editor | 🟡 Средняя | По умолчанию Public не имеет доступа к чтению |
| Отсутствие медиа-файлов (heroImage, logo) | 🟡 Средняя | Поля media показывают пустые селекторы |
| Ошибки в компонентах (program-item пустой) | 🟡 Средняя | Repeatable компоненты могут не рендериться без данных |
| Конфликт locale (i18n: ru) | 🟢 Низкая | Все данные сидируются с `locale: 'ru'` |

### 3.3 Наблюдения
- В текущем состоянии БД **нет записей** до запуска `seed-all.js`
- После сидирования single types создаются с `publishedAt` → доступны через API
- Админка должна показывать записи, но медиа-поля пусты (файлы не загружены)

---

## 4. Frontend Integration

### 4.1 API Module (frontend/assets/js/modules/api.js)
- 8 функций запроса: `getHomepage`, `getSiteSettings`, `getServices`, `getPortfolioWorks`, `getGalleryImages`, `getReviews`, `getTrainingCourses`, `getFaqs`
- Все используют `populate: '*'` или селективный populate
- Фильтруют по `isActive: true` для коллекций
- Таймаут 8 сек, retry 1 раз
- `loadAllData()` — `Promise.allSettled` для отказоустойчивости

### 4.2 Data Transformation (frontend/assets/js/modules/data.js)
- `transformHomepage`, `transformSiteSettings`, `transformServices`, `transformPortfolio`, `transformGallery`, `transformMaster`, `transformReviews`, `transformTraining`, `transformFaqs`
- **Fallback data** полностью дублирует оригинальный HTML контент
- При отсутствии API данных используется fallback

### 4.3 Render Modules
Каждая секция имеет свой рендерер:
- `renderHero`, `renderServices`, `renderPortfolio`, `renderGallery`, `renderMaster`, `renderReviews`, `renderTraining`, `renderContacts`, `renderFAQ`, `renderFooter`, `renderHeader`

### 4.4 Текущий статус интеграции
| Секция | API работает | Данные полные | Изображения есть | Статус |
|--------|--------------|---------------|------------------|--------|
| Hero | ✅ | ⚠️ нет heroImage, buttons, benefits | ❌ | PARTIAL |
| Services | ✅ | ✅ | ❌ | PARTIAL |
| Portfolio | ✅ | ⚠️ нет before/after images | ❌ | PARTIAL |
| Gallery | ✅ | ⚠️ нет images | ❌ | PARTIAL |
| Master | ✅ | ⚠️ нет masterImage, benefits | ❌ | PARTIAL |
| Reviews | ✅ | ✅ | N/A | DONE |
| Training | ✅ | ⚠️ нет program items, image | ❌ | PARTIAL |
| Contacts | ✅ | ✅ | N/A | DONE |
| FAQ | ✅ | ✅ | N/A | DONE |
| Header/Footer | ✅ | ✅ (из siteSettings) | N/A | DONE |

---

## 5. Архитектурные ограничения и риски

1. **Нет медиа-файлов в БД** — все изображения `null`, frontend использует локальные fallback'ы
2. **Repeatable компоненты не засеяны** — `heroButtons`, `benefits`, `program` пустые
3. **Single types требуют ручного создания/публикации** — без сидирования API возвращает 404
4. **Нет кастомной логики в контроллерах** — только core factories
5. **i18n настроен только на `ru`** — мультиязычность не поддерживается
6. **CORS ограничен localhost** — для продакшена нужно добавить продакшн домены
7. **Rate limiting не настроен** — отсутствует `strapi::rateLimit` middleware