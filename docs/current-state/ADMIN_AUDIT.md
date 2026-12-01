# Admin Panel Audit — Анализ административной панели Strapi

**Дата:** 2026-12-01  
**URL:** `http://localhost:1337/admin`  
**Версия Strapi:** 5.64.0

---

## 1. Общий статус

| Параметр | Статус | Детали |
|----------|--------|--------|
| Admin UI загружается | ✅ | `http://localhost:1337/admin` — работает |
| Content-Type Builder | ✅ | Все 8 типов контента + 8 компонентов зарегистрированы |
| Content Manager | ✅ | Доступен для всех типов |
| Media Library | ✅ | Пустая (нет загруженных файлов) |
| Preview | ✅ | Настроен на `http://localhost:3000` |
| Roles & Permissions | ⚠️ | Требует проверки Public permissions |

---

## 2. Content Types в админке

### 2.1 Single Types

#### Homepage
- **Display Name:** Homepage
- **API ID:** `homepage`
- **Draft & Publish:** ✅ Enabled
- **Поля в Content Manager:**
  - Hero Section: `heroTitle` (Text, required), `heroDescription` (Text), `heroImage` (Media), `heroButtons` (Repeatable Component)
  - Master Profile: `masterName` (Text), `masterDescription` (Rich Text), `masterImage` (Media), `masterQuote` (Text)
  - Benefits: `benefits` (Repeatable Component: Feature)
  - Section Headings: `sectionTitles` (Component: Section Titles)
  - SEO: `seo` (Component: SEO)

#### Site Settings
- **Display Name:** Site Settings
- **API ID:** `site-setting`
- **Draft & Publish:** ✅ Enabled
- **Поля в Content Manager:**
  - General: `studioName` (Text, required), `logo` (Media), `copyrightText` (Text)
  - Contact: `contact` (Component: Contact → phone, address, openingHours, coordinates, yandexMapsUrl, email)
  - Social Media: `socialLinks` (Component: Social Links → telegramUrl, instagramUrl, whatsappUrl, viberUrl)
  - SEO: `seo` (Component: SEO)

### 2.2 Collection Types

| Content Type | List View Columns | Edit View Sections |
|--------------|-------------------|---------------------|
| **Service** | name, slug, price, priceLabel, isActive, sortOrder, publishedAt | Main (name, slug, description), Pricing (price, priceLabel), Media (image), Settings (isActive, sortOrder) |
| **Portfolio Work** | title, category, isActive, sortOrder, publishedAt | Main (title, category), Images (beforeImage, afterImage), Details (description), Settings (isActive, sortOrder) |
| **Gallery Image** | image (thumb), alt, caption, isActive, sortOrder, publishedAt | Media (image), Details (alt, caption), Settings (isActive, sortOrder) |
| **Review** | author, rating, source, reviewDate, isActive, sortOrder, publishedAt | Content (author, reviewText, rating, reviewDate), Source (source enum), Settings (isActive, sortOrder) |
| **Training Course** | title, subtitle, duration, price, isActive, sortOrder, publishedAt | Main (title, subtitle, description), Program (program repeatable), Details (duration, price, image), Settings (isActive, sortOrder) |
| **FAQ** | question, isActive, sortOrder, publishedAt | Content (question, answer), Settings (isActive, sortOrder) |

---

## 3. Components в админке

| Component | Display Name | Type | Fields | Used In |
|-----------|--------------|------|--------|---------|
| `shared.seo` | SEO | Single | metaTitle, metaDescription, ogImage, canonicalUrl, noIndex | Homepage, Site Settings |
| `shared.contact` | Contact | Single | phone, address, openingHours, coordinates (nested), yandexMapsUrl, email | Site Settings |
| `shared.coordinates` | Coordinates | Single | lat, lng | Contact (nested) |
| `shared.social-links` | Social Links | Single | telegramUrl, instagramUrl, whatsappUrl, viberUrl | Site Settings |
| `shared.hero-button` | Hero Button | Repeatable | label, url, variant (enum), openInNewTab | Homepage.heroButtons |
| `shared.feature` | Feature | Repeatable | title, description, icon (media), sortOrder | Homepage.benefits |
| `shared.program-item` | Program Item | Repeatable | text | TrainingCourse.program |
| `shared.section-titles` | Section Titles | Single | servicesTitle, portfolioTitle, galleryTitle, reviewsTitle, trainingTitle, faqTitle | Homepage.sectionTitles |

---

## 4. Проблема "Пустой страницы редактирования"

### Наблюдения
При открытии существующих записей (после сидирования) в Content Manager:

1. **Single Types (Homepage, Site Settings)** — запись открывается, но:
   - Media поля (`heroImage`, `masterImage`, `logo`) показывают пустой селектор "Add media"
   - Repeatable компоненты (`heroButtons`, `benefits`) показывают пустой список "Add new component"
   - Nested компоненты (`sectionTitles`, `seo`, `contact`, `socialLinks`) отображаются корректно с данными

2. **Collection Types** — записи открываются, но:
   - Все Media поля (`image`, `beforeImage`, `afterImage`, `logo`) — пустые
   - `TrainingCourse.program` — пустой repeatable список
   - Остальные поля заполнены корректно

### Причины

| Причина | Подтверждено | Решение |
|---------|--------------|---------|
| Медиа-файлы не загружены в Media Library | ✅ Да | Загрузить файлы через Media Library и привязать |
| Repeatable компоненты не созданы при сидировании | ✅ Да | Создать записи компонентов через скрипт или вручную в админке |
| UID поле (slug) не автогенерировалось | ⚠️ Частично | Проверить логику UID в schema — `targetField: "name"` должно работать |
| Порядок полей в Edit View не оптимизирован | 🟢 Нет | Настроить через Content-Type Builder → Configure view |

### Не причины (исключены)
- ❌ Ошибки JavaScript в консоли админки — нет ошибок
- ❌ Недостаточно прав доступа — админ имеет полные права
- ❌ Конфликт схем — схема валидна, API работает
- ❌ Проблемы с i18n — используется только `ru`, данные сидируются с `locale: 'ru'`

---

## 5. Media Library

### Текущее состояние
- **Файлов:** 0
- **Папок:** Только корневая
- **Размер:** 0 KB

### Необходимые файлы (из frontend/assets/images)
| Файл | Назначение | Content Type / Поле |
|------|------------|---------------------|
| geroj.webp | Hero фото мастера | Homepage.heroImage |
| master.webp | Фото мастера в секции "О мастере" | Homepage.masterImage |
| z-brovi.webp | Услуга "Брови" | Service.image |
| z-guby.webp | Услуга "Губы" | Service.image |
| z-veki.webp | Услуга "Веки" | Service.image |
| z-ispr.webp | Услуга "Исправить татуаж" | Service.image |
| z-udal.webp | Услуга "Удаление татуажа" | Service.image |
| z-lami.webp | Услуга "Ламинирование" | Service.image |
| p29-do.webp, p29-posle.webp | Portfolio "Перманент губ" | PortfolioWork.beforeImage/afterImage |
| p21-do.webp, p21-posle.webp | Portfolio "Межресничка и стрелка" | PortfolioWork.beforeImage/afterImage |
| p25-do.webp, p25-posle.webp | Portfolio "Исправление старой стрелки" | PortfolioWork.beforeImage/afterImage |
| p26-do.webp, p26-posle.webp | Portfolio "Перекрытие серых бровей" | PortfolioWork.beforeImage/afterImage |
| p28-do.webp, p28-posle.webp | Portfolio "Коррекция контура бровей" | PortfolioWork.beforeImage/afterImage |
| g1.webp — g5.webp | Галерея (5 фото) | GalleryImage.image |
| og.png | Open Graph изображение | Homepage.seo.ogImage, SiteSettings.seo.ogImage |
| logo (нужен) | Логотип сайта | SiteSettings.logo |

### Рекомендуемая структура папок в Media Library
```
/uploads
  /hero           # geroj.webp
  /master         # master.webp
  /services       # z-*.webp (6 файлов)
  /portfolio      # pXX-do/posle.webp (10 файлов)
  /gallery        # g1-g5.webp (5 файлов)
  /seo            # og.png
  /logo           # logo файл
```

---

## 6. Roles & Permissions

### Current Roles
| Role | Description |
|------|-------------|
| Super Admin | Полный доступ (текущий пользователь) |
| Editor | Управление контентом (создание/редактирование/публикация) |
| Author | Только свои черновики |

### Public Role Permissions (КРИТИЧНО ПРОВЕРИТЬ)
В Strapi 5 **новые Content Types по умолчанию не имеют публичных прав**.

**Необходимо в Admin Panel → Settings → Users & Permissions → Roles → Public включить:**

| Content Type | find | findOne |
|--------------|------|---------|
| Homepage | ✅ | (Single Type) |
| Site Setting | ✅ | (Single Type) |
| Service | ✅ | ✅ |
| Portfolio Work | ✅ | — |
| Gallery Image | ✅ | — |
| Review | ✅ | — |
| Training Course | ✅ | — |
| FAQ | ✅ | — |

**Статус:** API работает → права, вероятно, настроены. Но нужно верифицировать в UI.

---

## 7. Preview Configuration

**config/admin.js:**
```javascript
preview: {
  enabled: true,
  url: env('FRONTEND_URL', 'http://localhost:3000'),
  paths: {
    homepage: '/',
    service: '/services/:slug',
    portfolioWork: '/portfolio/:id',
    trainingCourse: '/training/:id'
  }
}
```

**Проблема:** Frontend — статический HTML (`index.html`), нет отдельных страниц для `/services/:slug` и т.д.
- Preview кнопка для Homepage откроет `http://localhost:3000/` ✅
- Preview для Service откроет `http://localhost:3000/services/:slug` ❌ (404 на статическом сайте)
- Аналогично для Portfolio Work и Training Course

**Рекомендация:** Либо убрать preview paths для коллекций, либо реализовать SSR/SSG для детальных страниц.

---

## 8. Internationalization (i18n)

**config/plugins.js:**
```javascript
i18n: {
  config: {
    locales: ['ru'],
    defaultLocale: 'ru'
  }
}
```

- Только один язык: `ru`
- Все данные сидируются с `locale: 'ru'`
- В админке локаль не переключается (только одна)
- **Статус:** OK для текущих требований

---

## 9. Настройки админки (config/admin.js)

```javascript
{
  head: { favicon: '/favicon.ico' },
  theme: {
    colors: {
      primary100: '#fef3f2',
      primary200: '#fde8e6',
      primary500: '#e85d4f',  // Брендовый цвет
      primary600: '#d14a3d',
      primary700: '#b83d32'
    }
  },
  preview: { enabled: true, url: 'http://localhost:3000', paths: {...} },
  serveAdminPanel: true,
  auth: { secret: env('ADMIN_JWT_SECRET') }
}
```

**Статус:** Базовые настройки выполнены. Тема брендирована.

---

## 10. Отсутствующие настройки (Checklist)

- [ ] **Media Library** — загрузить все 23+ изображений и привязать к записям
- [ ] **Repeatable компоненты** — заполнить `heroButtons` (2), `benefits` (6), `program` (12 items)
- [ ] **Public Permissions** — верифицировать в UI для всех Content Types
- [ ] **Slug (UID) для Services** — проверить автогенерацию, при необходимости заполнить вручную
- [ ] **Preview paths** — скорректировать для статического frontend
- [ ] **Field descriptions/hints** — добавить русские подсказки в Content-Type Builder
- [ ] **Validation messages** — настроить русские сообщения об ошибках
- [ ] **Sortable plugin** — установить `strapi-plugin-sortable` для drag-and-drop сортировки коллекций
- [ ] **Audit log plugin** — установить для отслеживания изменений
- [ ] **Favicon** — добавить `/public/favicon.ico`
- [ ] **API Tokens** — создать для frontend/build integration
- [ ] **Webhooks** — настроить на publish/unpublish для перестроения сайта

---

## 11. Диагностика пустой страницы (Troubleshooting Guide)

Если при открытии записи в админке страница пустая/белая:

### Шаг 1: Проверить консоль браузера (F12)
- Ошибки JavaScript → указать на баг Strapi или конфликт плагинов
- Network errors → проблемы с API

### Шаг 2: Проверить Network tab
- Запрос `GET /api/admin/content-manager/collections/api::homepage.homepage/1` — должен вернуть 200
- Проверить response — есть ли данные

### Шаг 3: Проверить права доступа
- Settings → Roles → Editor/Author → Content Type permissions

### Шаг 4: Проверить наличие записи в БД
```bash
# SQLite
sqlite3 .tmp/data.db "SELECT * FROM homepages;"
```

### Шаг 5: Проверить locale
- Если i18n включен, запись должна иметь `locale: 'ru'`
- Фильтр в Content Manager должен соответствовать locale

### Шаг 6: Очистить кэш Strapi
```bash
rm -rf .tmp .cache
npm run build
npm run develop
```

---

## 12. Резюме

**Админка функциональна**, но требует наполнения данными:
1. **Media Library пуста** — главная причина "пустых" медиа-полей
2. **Repeatable компоненты не заполнены** — `heroButtons`, `benefits`, `program`
3. **Public permissions** — нужно верифицировать в UI
4. **Preview paths** — не соответствуют статическому frontend

**Никаких критических багов в админке не обнаружено.** Проблемы "пустой страницы" обусловлены отсутствием данных, а не ошибками платформы.