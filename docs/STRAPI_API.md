# Strapi 5 API Reference

## Base Configuration

| Setting | Value |
|---------|-------|
| Base URL | `https://api.yourdomain.com` (or `http://localhost:1337` dev) |
| API Prefix | `/api` |
| Content-Type | `application/json` |
| Auth | Public read (GET), Admin write (POST/PUT/DELETE) |

---

## Strapi 5 Response Format

**Important:** Strapi 5 uses **flattened responses** (no `attributes` wrapper).

### v4 (Legacy)
```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "Service Name",
      "price": 1500
    }
  }
}
```

### v5 (Current)
```json
{
  "data": {
    "id": 1,
    "name": "Service Name",
    "price": 1500
  }
}
```

### Collection Response
```json
{
  "data": [
    { "id": 1, "name": "Service 1", ... },
    { "id": 2, "name": "Service 2", ... }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 2
    }
  }
}
```

### Error Response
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

---

## Endpoints

### Single Types

#### Get Homepage
```
GET /api/homepage
```

**Query Parameters:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| populate | string | `*` | Relations to populate (`*`, `heroButtons`, `benefits`, `sectionTitles`, `seo`, `seo.ogImage`) |
| locale | string | — | i18n locale (if enabled) |

**Example:**
```
GET /api/homepage?populate[heroButtons]=*&populate[benefits]=*&populate[sectionTitles]=*&populate[seo][populate][ogImage]=*
```

**Response:**
```json
{
  "data": {
    "id": 1,
    "heroTitle": "Профессиональный маникюр и педикюр",
    "heroDescription": "Качественные услуги в уютной атмосфере",
    "heroImage": { "id": 5, "url": "/uploads/hero.jpg", "alternativeText": "..." },
    "heroButtons": [
      { "id": 1, "label": "Записаться", "url": "/booking", "variant": "primary", "openInNewTab": false }
    ],
    "rating": 4.9,
    "masterName": "Мария Иванова",
    "masterDescription": "...",
    "masterImage": { ... },
    "masterQuote": "Красота начинается с ухода за собой",
    "benefits": [
      { "id": 1, "title": "Стерильные инструменты", "description": "...", "icon": "shield", "sortOrder": 0 }
    ],
    "sectionTitles": {
      "servicesTitle": "Услуги",
      "portfolioTitle": "Работы",
      "galleryTitle": "Галерея",
      "reviewsTitle": "Отзывы",
      "trainingTitle": "Обучение",
      "faqTitle": "FAQ"
    },
    "seo": {
      "metaTitle": "Студия красоты — Маникюр, Педикюр, Наращивание",
      "metaDescription": "Профессиональные услуги ногтевого сервиса...",
      "ogImage": { ... },
      "canonicalUrl": "https://studio.com/",
      "noIndex": false
    },
    "publishedAt": "2026-01-15T10:30:00.000Z",
    "createdAt": "2026-01-10T08:00:00.000Z",
    "updatedAt": "2026-01-15T10:30:00.000Z"
  }
}
```

#### Get Site Settings
```
GET /api/site-setting
```

**Query Parameters:** Same as Homepage.

**Populate Example:**
```
GET /api/site-setting?populate[contact][populate][coordinates]=*&populate[socialLinks]=*&populate[logo]=*&populate[seo][populate][ogImage]=*
```

---

### Collection Types

All collection endpoints support standard Strapi 5 query parameters.

#### Common Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `populate` | string/array | Relations to populate (`*`, `image`, `seo.ogImage`) |
| `fields` | string/array | Fields to return (`name,slug,price`) |
| `filters` | object | Filter conditions |
| `sort` | string/array | Sort order (`sortOrder:asc`, `name:desc`) |
| `pagination[page]` | integer | Page number (default: 1) |
| `pagination[pageSize]` | integer | Items per page (default: 25, max: 100) |
| `locale` | string | i18n locale |

#### Filter Syntax
```
filters[field][$eq]=value
filters[field][$ne]=value
filters[field][$in]=(a,b,c)
filters[field][$gt]=value
filters[field][$gte]=value
filters[field][$lt]=value
filters[field][$lte]=value
filters[field][$contains]=value
filters[field][$containsi]=value (case-insensitive)
filters[field][$null]=true
```

#### Sort Syntax
```
sort=field:asc
sort=field:desc
sort=field1:asc,field2:desc
```

---

### Services

#### List Services
```
GET /api/services
```

**Typical Query:**
```
GET /api/services?filters[isActive][$eq]=true&sort=sortOrder:asc,name:asc&populate[image]=*&pagination[pageSize]=50
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "Маникюр классический",
      "slug": "manikur-klassicheskiy",
      "description": "<p>Классический маникюр с...</p>",
      "price": 1500.00,
      "priceLabel": "от 1500 ₽",
      "image": { "id": 10, "url": "/uploads/manicure.jpg", "width": 800, "height": 600 },
      "isActive": true,
      "sortOrder": 0,
      "publishedAt": "2026-01-12T12:00:00.000Z",
      "createdAt": "2026-01-10T09:00:00.000Z",
      "updatedAt": "2026-01-12T12:00:00.000Z"
    }
  ],
  "meta": { "pagination": { "page": 1, "pageSize": 50, "pageCount": 1, "total": 12 } }
}
```

#### Get Single Service
```
GET /api/services/:id
# or by slug (requires custom route/controller)
GET /api/services?filters[slug][$eq]=manikur-klassicheskiy
```

---

### Portfolio Works

#### List Portfolio Works
```
GET /api/portfolio-works
```

**Typical Query:**
```
GET /api/portfolio-works?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[beforeImage]=*&populate[afterImage]=*&pagination[pageSize]=20
```

---

### Gallery Images

#### List Gallery Images
```
GET /api/gallery-images
```

**Typical Query:**
```
GET /api/gallery-images?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&pagination[pageSize]=50
```

---

### Reviews

#### List Reviews
```
GET /api/reviews
```

**Typical Query:**
```
GET /api/reviews?filters[isActive][$eq]=true&sort=sortOrder:asc,reviewDate:desc&populate=*&pagination[pageSize]=10
```

**Filter by Source:**
```
GET /api/reviews?filters[source][$eq]=yandex&filters[isActive][$eq]=true
```

---

### Training Courses

#### List Training Courses
```
GET /api/training-courses
```

**Typical Query:**
```
GET /api/training-courses?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&populate[program]=*&pagination[pageSize]=20
```

**Program Items Response:**
```json
"program": [
  { "id": 1, "text": "Анатомия ногтевой пластины" },
  { "id": 2, "text": "Виды маникюра: аппаратный, комбинированный" },
  { "id": 3, "text": "Практика на моделях" }
]
```

---

### FAQs

#### List FAQs
```
GET /api/faqs
```

**Typical Query:**
```
GET /api/faqs?filters[isActive][$eq]=true&sort=sortOrder:asc&pagination[pageSize]=50
```

---

## Media URLs

### Absolute vs Relative

| Config | Media URL Format |
|--------|------------------|
| `APP_URL` set | `https://api.domain.com/uploads/image.jpg` |
| `APP_URL` not set | `/uploads/image.jpg` |

**Recommendation:** Always set `APP_URL` in `.env` for production.

### Media Object Shape
```json
{
  "id": 10,
  "name": "manicure.jpg",
  "alternativeText": "Классический маникюр",
  "caption": "Пример работы",
  "width": 800,
  "height": 600,
  "formats": {
    "thumbnail": { "url": "/uploads/thumbnail_manicure.jpg", "width": 156, "height": 117 },
    "small": { "url": "/uploads/small_manicure.jpg", "width": 500, "height": 375 },
    "medium": { "url": "/uploads/medium_manicure.jpg", "width": 750, "height": 562 },
    "large": { "url": "/uploads/large_manicure.jpg", "width": 1000, "height": 750 }
  },
  "hash": "manicure_abc123",
  "ext": ".jpg",
  "mime": "image/jpeg",
  "size": 45.2,
  "url": "/uploads/manicure.jpg",
  "previewUrl": null,
  "provider": "local",
  "createdAt": "2026-01-10T09:00:00.000Z",
  "updatedAt": "2026-01-10T09:00:00.000Z"
}
```

---

## Authentication & Permissions

### Public Role (Unauthenticated)
| Endpoint | GET | POST | PUT | DELETE |
|----------|:---:|:----:|:---:|:------:|
| /api/homepage | ✓ | ✗ | ✗ | ✗ |
| /api/site-setting | ✓ | ✗ | ✗ | ✗ |
| /api/services | ✓ | ✗ | ✗ | ✗ |
| /api/portfolio-works | ✓ | ✗ | ✗ | ✗ |
| /api/gallery-images | ✓ | ✗ | ✗ | ✗ |
| /api/reviews | ✓ | ✗ | ✗ | ✗ |
| /api/training-courses | ✓ | ✗ | ✗ | ✗ |
| /api/faqs | ✓ | ✗ | ✗ | ✗ |

### Editor Role (Authenticated)
| Endpoint | GET | POST | PUT | DELETE |
|----------|:---:|:----:|:---:|:------:|
| All collections | ✓ | ✓ | ✓* | ✗ |
| Single types | ✓ | ✗ | ✓ | ✗ |

*PUT allowed only for draft/publish workflow, not direct delete.

### Admin Role
Full access to all endpoints including DELETE.

### API Tokens
Create API tokens in Admin Panel → Settings → API Tokens for server-to-server communication.

---

## CORS Configuration

**File:** `config/middlewares.ts`

```javascript
export default [
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      headers: '*',
      origin: [
        'https://yourdomain.com',
        'https://www.yourdomain.com',
        'http://localhost:3000',
        'http://localhost:5173'
      ],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      credentials: false,
      keepHeaderOnError: true
    }
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public'
];
```

---

## Rate Limiting

**File:** `config/middlewares.ts` (add after CORS)

```javascript
{
  name: 'strapi::rateLimit',
  config: {
    max: 100, // requests
    interval: 60000, // 1 minute
    message: 'Too many requests, please try again later.'
  }
}
```

For production, consider stricter limits on write endpoints.

---

## Custom Routes (Optional)

### Service by Slug
**File:** `src/api/service/routes/custom.js`

```javascript
export default [
  {
    method: 'GET',
    path: '/services/slug/:slug',
    handler: 'service.findBySlug',
    config: { policies: [] }
  }
];
```

**Controller:** `src/api/service/controllers/service.js`

```javascript
export default {
  async findBySlug(ctx) {
    const { slug } = ctx.params;
    const entity = await strapi.db.query('api::service.service').findOne({
      where: { slug },
      populate: ['image']
    });
    if (!entity) return ctx.notFound('Service not found');
    return ctx.send({ data: entity });
  }
};
```

---

## Webhooks

Configure in Admin Panel → Settings → Webhooks for:
- Content published/unpublished → rebuild static site
- Media uploaded → optimize images

---

## Performance Tips

1. **Selective populate**: Only populate needed relations
2. **Field selection**: Use `fields=name,slug,price` to reduce payload
3. **Pagination**: Always paginate collections
4. **Caching**: Add CDN/reverse proxy caching for GET endpoints
5. **Database indexes**: Ensure indexes on `slug`, `isActive`, `sortOrder`, `publishedAt`
6. **MySQL-specific**:
   - Use `EXPLAIN` on slow queries to verify index usage
   - Enable MySQL query cache (if using MySQL 5.7) or rely on 8.0+ optimizer
   - Configure `innodb_buffer_pool_size` to 70-80% of RAM
   - Use connection pooling (configured in `config/database.ts`)
   - Consider read replicas for high-traffic read endpoints

---

## Example Frontend Integration (TypeScript)

```typescript
// types/strapi.ts
export interface StrapiResponse<T> {
  data: T;
  meta?: { pagination: PaginationMeta };
}

export interface Service {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  priceLabel: string;
  image: Media;
  isActive: boolean;
  sortOrder: number;
}

// api/services.ts
const API_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

export async function getServices(): Promise<Service[]> {
  const params = new URLSearchParams({
    'filters[isActive][$eq]': 'true',
    'sort': 'sortOrder:asc,name:asc',
    'populate[image]': '*',
    'pagination[pageSize]': '50'
  });
  
  const res = await fetch(`${API_URL}/api/services?${params}`);
  const json: StrapiResponse<Service[]> = await res.json();
  return json.data;
}
```