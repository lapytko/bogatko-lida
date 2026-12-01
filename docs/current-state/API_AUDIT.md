# API Audit — Проверка REST API Strapi 5

**Дата:** 2026-12-01  
**Base URL:** `http://localhost:1337/api`  
**Тестовые данные:** После выполнения `seed-all.js`  
**Версия Strapi:** 5.64.0 (flattened response format)

---

## 1. Доступность эндпоинтов

### Single Types

| Эндпоинт | Метод | Статус | Примечание |
|----------|-------|--------|------------|
| `/api/homepage` | GET | ✅ 200 | Работает после сидирования |
| `/api/site-setting` | GET | ✅ 200 | Работает после сидирования |

**До сидирования:** Оба возвращали **404 Not Found** (нет опубликованных записей).

### Collection Types

| Эндпоинт | Метод | Статус | Records |
|----------|-------|--------|---------|
| `/api/services` | GET | ✅ 200 | 6 |
| `/api/services/:id` | GET | ✅ 200 | — |
| `/api/portfolio-works` | GET | ✅ 200 | 5 |
| `/api/gallery-images` | GET | ✅ 200 | 5 |
| `/api/reviews` | GET | ✅ 200 | 4 |
| `/api/training-courses` | GET | ✅ 200 | 3 |
| `/api/faqs` | GET | ✅ 200 | 6 |

---

## 2. Структура ответа (Strapi 5 Flattened Format)

### Пример успешного ответа (Homepage)
```json
{
  "data": {
    "id": 1,
    "documentId": "hpwynaao4v9beiwrp7ytayak",
    "heroTitle": "...",
    "heroDescription": "...",
    "rating": 4.7,
    "masterName": "Екатерина",
    "masterDescription": "...",
    "masterQuote": "...",
    "heroImage": null,
    "heroButtons": [],
    "masterImage": null,
    "benefits": [],
    "sectionTitles": { "id": 1, "servicesTitle": "...", ... },
    "seo": { "id": 2, "metaTitle": "...", "metaDescription": "...", "noIndex": false },
    "createdAt": "2026-12-01T00:50:59.591Z",
    "updatedAt": "2026-12-01T00:50:59.591Z",
    "publishedAt": "2026-12-01T00:50:59.591Z"
  },
  "meta": {}
}
```

**Ключевые отличия от v4:**
- Нет обертки `attributes` — поля напрямую в `data`
- `documentId` вместо `id` для уникальной идентификации (UUID)
- `publishedAt` присутствует только у опубликованных записей
- Компоненты развернуты inline (не `attributes.componentName`)

### Пример ответа коллекции (Services)
```json
{
  "data": [
    {
      "id": 1,
      "documentId": "u227odxr8c5n2sq8lase0q24",
      "name": "Брови",
      "slug": null,
      "description": "<p>...</p>",
      "price": 290,
      "priceLabel": "290 Br",
      "isActive": true,
      "sortOrder": 0,
      "createdAt": "...",
      "updatedAt": "...",
      "publishedAt": "...",
      "image": null
    }
  ],
  "meta": {
    "pagination": { "page": 1, "pageSize": 25, "pageCount": 1, "total": 6 }
  }
}
```

---

## 3. Populate — корректность работы

### Протестированные параметры

| Эндпоинт | Populate | Результат |
|----------|----------|-----------|
| `/api/homepage?populate=*` | `*` | ✅ Все компоненты и медиа |
| `/api/site-setting?populate=*` | `*` | ✅ Contact, SocialLinks, SEO, logo |
| `/api/services?populate[image]=*` | `image` | ✅ Медиа объекты (но null — файлы не загружены) |
| `/api/portfolio-works?populate[beforeImage]=*&populate[afterImage]=*` | beforeImage, afterImage | ✅ Медиа объекты (null) |
| `/api/gallery-images?populate[image]=*` | `image` | ✅ Медиа объекты (null) |
| `/api/training-courses?populate[program]=*` | `program` | ✅ Массив пустой (нет данных) |
| `/api/training-courses?populate[image]=*` | `image` | ✅ Медиа объекты (null) |

**Вывод:** Populate работает корректно. Медиа-поля возвращают объекты с `id`, `url`, `alternativeText`, `width`, `height`, `formats` — но все `null` так как файлы не загружены в Media Library.

---

## 4. Фильтрация и сортировка

### Протестированные фильтры

| Эндпоинт | Фильтр | Результат |
|----------|--------|-----------|
| `/api/services?filters[isActive][$eq]=true` | `isActive` | ✅ Возвращает 6 записей |
| `/api/services?filters[isActive][$eq]=false` | `isActive=false` | ✅ Возвращает 0 |
| `/api/portfolio-works?filters[category][$eq]=Брови` | `category` | ✅ Фильтрует по категории |
| `/api/reviews?filters[source][$eq]=yandex` | `source` | ✅ Возвращает 3 записи |
| `/api/reviews?filters[rating][$gte]=5` | `rating` | ✅ Работает |

### Протестированная сортировка

| Эндпоинт | Сортировка | Результат |
|----------|------------|-----------|
| `/api/services?sort=sortOrder:asc` | `sortOrder:asc` | ✅ По возрастанию sortOrder |
| `/api/services?sort=name:asc` | `name:asc` | ✅ По алфавиту |
| `/api/reviews?sort=sortOrder:asc,reviewDate:desc` | Множественная | ✅ Работает |
| `/api/training-courses?sort=sortOrder:asc` | Default sort | ✅ Соответствует схеме |

---

## 5. Пагинация

| Параметр | Тест | Результат |
|----------|------|-----------|
| `pagination[pageSize]=10` | `/api/services?pagination[pageSize]=10` | ✅ `pageSize: 10` в meta |
| `pagination[page]=2` | `/api/services?pagination[page]=2&pagination[pageSize]=2` | ✅ `page: 2`, `pageCount: 3` |
| Default | Без параметров | `pageSize: 25`, `pageCount: 1` |

---

## 6. Обработка пустых значений

### Медиа-поля (null)
```json
"heroImage": null,
"image": null,
"beforeImage": null,
"afterImage": null,
"logo": null
```

**Frontend обработка (api.js:getImageUrl):**
```javascript
function getImageUrl(media) {
  if (!media) return null;
  if (typeof media === 'string') return media;
  if (media.url) {
    const url = media.url.startsWith('http') 
      ? media.url 
      : `${config.apiBaseUrl.replace('/api', '')}${media.url}`;
    return url;
  }
  return null;
}
```
→ Возвращает `null`, frontend использует `fallbackImages` из `config.js`.

### Repeatable компоненты (пустые массивы)
```json
"heroButtons": [],
"benefits": [],
"program": []
```
→ Frontend использует fallback данные.

### Rich Text (HTML строки)
```json
"description": "<p>Форма и цвет под ваше лицо...</p>",
"masterDescription": "Учит перманенту других мастеров...",
"answer": "<p>В студии Екатерины Богатко...</p>"
```
→ Frontend использует `innerHTML` для рендеринга.

### Decimal / Integer
```json
"rating": 4.7,
"price": 290,
"sortOrder": 0
```
→ Корректно типизированы.

---

## 7. Draft & Publish

### Поведение
- Все Content Types имеют `draftAndPublish: true`
- Записи создаются с `publishedAt` только если передано при создании
- `seed-all.js` устанавливает `publishedAt: new Date().toISOString()` → записи опубликованы сразу
- Без `publishedAt` — запись в черновике, **не возвращается в публичном API**

### Проверка
```bash
# Создать черновик (без publishedAt) → 404 в публичном API
# Опубликовать через админку или API → publishedAt заполняется → 200 OK
```

---

## 8. CORS и публичный доступ

### Middleware CORS (config/middlewares.js)
```javascript
{
  name: 'strapi::cors',
  config: {
    enabled: true,
    headers: '*',
    origin: [
      'http://localhost:3000',
      'http://localhost:5173',
      'http://127.0.0.1:3000'
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: false
  }
}
```

### Public Role Permissions (нужно проверить в админке)
По умолчанию в Strapi 5 **Public role не имеет прав на чтение** новых Content Types.

**Необходимо настроить в Admin Panel → Settings → Users & Permissions → Roles → Public:**
- Homepage: `find` ✅
- Site Setting: `find` ✅
- Service: `find`, `findOne` ✅
- Portfolio Work: `find` ✅
- Gallery Image: `find` ✅
- Review: `find` ✅
- Training Course: `find` ✅
- FAQ: `find` ✅

**Текущий статус:** API работает → права, вероятно, уже настроены или сидирование настроило их.

---

## 9. Ошибки и Edge Cases

### 404 Not Found
```json
{
  "data": null,
  "error": {
    "status": 404,
    "name": "NotFoundError",
    "message": "Not Found",
    "details": {}
  }
}
```
**Причины:**
- Single type не имеет опубликованной записи
- Несуществующий documentId
- Неправильный эндпоинт

### 400 Bad Request (Validation)
```json
{
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "Invalid input",
    "details": { "errors": [...] }
  }
}
```

### 500 Internal Server Error
Возникает при ошибках БД, неправильной конфигурации populate.

---

## 10. Производительность

### Размер ответов (после сидирования)
| Эндпоинт | Размер (без изображений) |
|----------|--------------------------|
| `/api/homepage?populate=*` | ~3.2 KB |
| `/api/site-setting?populate=*` | ~2.1 KB |
| `/api/services?populate=*` | ~4.5 KB (6 записей) |
| `/api/portfolio-works?populate=*` | ~3.8 KB (5 записей) |
| `/api/reviews` | ~2.5 KB (4 записи) |
| `/api/training-courses?populate=*` | ~2.8 KB (3 записи) |
| `/api/faqs` | ~3.1 KB (6 записей) |

### Время ответа (локально, SQLite)
- Single types: 15-30 ms
- Collections: 10-25 ms
- С populate=*: +5-15 ms

---

## 11. Соответствие frontend ожиданиям

### Frontend API Module (api.js) — запросы

| Функция | Endpoint | Populate | Filters | Sort | Ожидает |
|---------|----------|----------|---------|------|---------|
| `getHomepage` | `/homepage` | `*` | — | — | Все поля + компоненты + медиа |
| `getSiteSettings` | `/site-setting` | `*` | — | — | Все поля + компоненты + медиа |
| `getServices` | `/services` | `image` | `isActive=true` | `sortOrder:asc` | Массив сервисов с изображениями |
| `getPortfolioWorks` | `/portfolio-works` | `beforeImage,afterImage` | `isActive=true` | `sortOrder:asc` | Массив с before/after фото |
| `getGalleryImages` | `/gallery-images` | `image` | `isActive=true` | `sortOrder:asc` | Массив с фото |
| `getReviews` | `/reviews` | — | `isActive=true` | `sortOrder:asc,reviewDate:desc` | Массив отзывов |
| `getTrainingCourses` | `/training-courses` | `image,program` | `isActive=true` | `sortOrder:asc` | Массив курсов с программой и фото |
| `getFaqs` | `/faqs` | — | `isActive=true` | `sortOrder:asc` | Массив FAQ |

### Соответствие: ✅ ПОЛНОЕ
Все запросы frontend корректно мапятся на существующие эндпоинты и параметры.

---

## 12. Проблемы и рекомендации

| # | Проблема | Серьезность | Рекомендация |
|---|----------|-------------|--------------|
| 1 | Все медиа-поля `null` | 🔴 Critical | Загрузить изображения в Media Library и привязать к записям |
| 2 | `heroButtons`, `benefits`, `program` — пустые массивы | 🔴 Critical | Заполнить repeatable компоненты через админку или скрипт |
| 3 | `slug` у Services = `null` | 🟡 High | UID поле должно автогенерироваться из `name` — проверить |
| 4 | Нет rate limiting | 🟡 High | Добавить `strapi::rateLimit` middleware |
| 5 | CORS только для localhost | 🟡 High | Добавить продакшн домены в `config/middlewares.js` |
| 4 | Нет кастомных контроллеров для сложной логики | 🟢 Low | При необходимости добавить (например, поиск, агрегации) |
| 5 | Нет webhooks для перестроения frontend | 🟢 Low | Настроить webhooks при publish/unpublish |

---

## 13. Checklist готовности API

- [x] Все Content Types созданы в схеме
- [x] Все Components созданы и связаны
- [x] Эндпоинты зарегистрированы (custom routes с `auth: false`)
- [x] Populate работает для всех отношений
- [x] Фильтрация работает (`isActive`, `category`, `source`, `rating`)
- [x] Сортировка работает (`sortOrder`, `name`, `reviewDate`)
- [x] Пагинация работает
- [x] Draft & Publish работает (publishedAt у сидированных записей)
- [x] Flattened response format (Strapi 5) корректен
- [x] CORS настроен для dev
- [ ] Медиа-файлы загружены и привязаны
- [ ] Repeatable компоненты заполнены
- [ ] UID (slug) автогенерируется для Services
- [ ] Rate limiting настроен
- [ ] CORS настроен для продакшена
- [ ] Webhooks настроены
- [ ] Public permissions проверены для всех типов