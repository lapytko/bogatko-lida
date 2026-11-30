# Strapi 5 Components Specification

## Overview

This document details all reusable components in the Strapi 5 CMS. Components are embedded within content types and provide structured, type-safe data blocks. No Dynamic Zones are used.

---

## Component Categories

### 1. SEO Component (`shared.seo`)

**Type:** Non-repeatable (Single)  
**Used in:** Homepage, Site Settings

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| metaTitle | Text | Yes | Max 60 chars | Page title for search results |
| metaDescription | Text | Yes | Max 160 chars | Meta description for search results |
| ogImage | Media (image) | No | — | Open Graph image (1200×630 recommended) |
| canonicalUrl | Text | No | URL format | Canonical URL for duplicate content |
| noIndex | Boolean | Yes | Default: false | Prevent search indexing |

**Admin UI Notes:**
- Group under "SEO" collapsible section
- Show character count for metaTitle/metaDescription
- ogImage: restrict to images only

---

### 2. Contact Component (`shared.contact`)

**Type:** Non-repeatable (Single)  
**Used in:** Site Settings

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| phone | Text | Yes | Regex: `^\+?[0-9\s()-]{7,20}$` | Primary phone number |
| address | Text | Yes | Max 200 chars | Physical address |
| openingHours | Text | Yes | Max 100 chars | e.g., "Пн–Вс 10:00–21:00" |
| coordinates | Component (`shared.coordinates`) | Yes | — | Map coordinates |
| yandexMapsUrl | Text | No | URL format | Direct Yandex Maps link |
| email | Email | No | — | Contact email |

**Admin UI Notes:**
- Group under "Contact Information"
- phone: show placeholder "+7 (XXX) XXX-XX-XX"
- coordinates: render as nested component form

---

### 3. Coordinates Component (`shared.coordinates`)

**Type:** Non-repeatable (Single)  
**Used in:** Contact Component (nested)

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| lat | Decimal | Yes | Min: -90, Max: 90 | Latitude |
| lng | Decimal | Yes | Min: -180, Max: 180 | Longitude |

**Admin UI Notes:**
- Show as two side-by-side number inputs
- Add helper text: "Decimal degrees, e.g., 55.7558, 37.6176"
- Consider adding a map picker plugin in future

---

### 4. Social Links Component (`shared.social-links`)

**Type:** Non-repeatable (Single)  
**Used in:** Site Settings

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| telegramUrl | Text | No | URL format | Telegram channel/profile |
| instagramUrl | Text | No | URL format | Instagram profile |
| whatsappUrl | Text | No | URL format | WhatsApp chat link (wa.me/...) |
| viberUrl | Text | No | URL format | Viber chat link |

**Admin UI Notes:**
- Group under "Social Media"
- Show platform icons as field prefixes
- whatsappUrl: suggest `https://wa.me/7XXXXXXXXXX` format

---

### 5. Hero Button Component (`shared.hero-button`)

**Type:** Repeatable  
**Used in:** Homepage (heroButtons)

| Field | Type | Required | Validation | Default | Description |
|-------|------|----------|------------|---------|-------------|
| label | Text | Yes | Max 40 chars | — | Button text |
| url | Text | Yes | URL format | — | Destination URL |
| variant | Enumeration | Yes | [primary, secondary] | primary | Visual style |
| openInNewTab | Boolean | Yes | — | false | `target="_blank"` |

**Admin UI Notes:**
- Render as sortable list (drag-and-drop via sortOrder)
- variant: show as radio buttons or select with color preview
- Max 3 buttons recommended (UI constraint, not enforced)

---

### 6. Feature Component (`shared.feature`)

**Type:** Repeatable  
**Used in:** Homepage (benefits)

| Field | Type | Required | Validation | Default | Description |
|-------|------|----------|------------|---------|-------------|
| title | Text | Yes | Max 60 chars | — | Benefit title |
| description | Text | No | Max 300 chars | — | Benefit description |
| icon | Text / Media (image) | No | — | — | Icon identifier or uploaded SVG/PNG |
| sortOrder | Integer | Yes | Min: 0 | 0 | Display order |

**Admin UI Notes:**
- icon: allow either text (icon class/name) OR media upload
- Sortable list with drag-and-drop
- Recommended: 4-6 features

---

### 7. Program Item Component (`shared.program-item`)

**Type:** Repeatable  
**Used in:** Training Course (program)

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| text | Text | Yes | Max 200 chars | Curriculum item text |

**Admin UI Notes:**
- Simple sortable list of text items
- Each item = one line in course program
- No rich text needed

---

### 8. Section Titles Component (`shared.section-titles`)

**Type:** Non-repeatable (Single)  
**Used in:** Homepage (sectionTitles)

| Field | Type | Required | Validation | Default | Description |
|-------|------|----------|------------|---------|-------------|
| servicesTitle | Text | Yes | Max 60 chars | "Услуги" | Services section heading |
| portfolioTitle | Text | Yes | Max 60 chars | "Работы" | Portfolio section heading |
| galleryTitle | Text | Yes | Max 60 chars | "Галерея" | Gallery section heading |
| reviewsTitle | Text | Yes | Max 60 chars | "Отзывы" | Reviews section heading |
| trainingTitle | Text | Yes | Max 60 chars | "Обучение" | Training section heading |
| faqTitle | Text | Yes | Max 60 chars | "FAQ" | FAQ section heading |

**Admin UI Notes:**
- Group under "Section Headings"
- All fields required to prevent empty headings
- Pre-fill with Russian defaults as shown

---

## Component Usage Matrix

| Component | Homepage | Site Settings | Service | Portfolio Work | Gallery Image | Review | Training Course | FAQ |
|-----------|:--------:|:-------------:|:-------:|:--------------:|:-------------:|:------:|:---------------:|:---:|
| seo | ✓ | ✓ | | | | | | |
| contact | | ✓ | | | | | | |
| coordinates | (nested) | (nested) | | | | | | |
| social-links | | ✓ | | | | | | |
| hero-button | ✓ (repeatable) | | | | | | | |
| feature | ✓ (repeatable) | | | | | | | |
| program-item | | | | | | | ✓ (repeatable) | |
| section-titles | ✓ | | | | | | | |

---

## Component Design Principles

1. **Flattened structure**: No deep nesting beyond 2 levels (Contact → Coordinates)
2. **Repeatable vs Single**: Use repeatable for lists (buttons, features, program items); single for grouped fields (SEO, Contact, Section Titles)
3. **Type safety**: Each component has a fixed schema — no dynamic zones
4. **Reusability**: Components are in `shared` namespace for cross-type use
5. **Validation at component level**: Required/validation rules defined once, enforced everywhere

---

## Admin Panel Configuration

### Component Field Groups

In `config/admin.ts` or via Content-Type Builder UI:

```javascript
// Example field grouping for Homepage
{
  name: 'hero',
  fields: ['heroTitle', 'heroDescription', 'heroImage', 'heroButtons']
},
{
  name: 'master',
  fields: ['masterName', 'masterDescription', 'masterImage', 'masterQuote']
},
{
  name: 'benefits',
  fields: ['benefits']
},
{
  name: 'sections',
  fields: ['sectionTitles']
},
{
  name: 'seo',
  fields: ['seo']
}
```

### Repeatable Component Sorting

Strapi 5 does not have native drag-and-drop for repeatable components. Options:
1. **sortOrder field** (current approach): Manual integer input
2. **Plugin**: `strapi-plugin-sortable` or similar for drag-and-drop
3. **Custom admin panel extension**: For future enhancement

---

## MySQL Storage Details

### JSON Column Storage

In MySQL (5.7.8+ / 8.0+), all components are stored as **JSON columns**:

| Component Type | Storage | MySQL Type |
|----------------|---------|------------|
| Non-repeatable (Single) | Single JSON object | `JSON` |
| Repeatable | JSON array of objects | `JSON` |

**Example: Homepage `heroButtons` (repeatable)**
```json
[
  { "id": 1, "label": "Записаться", "url": "/booking", "variant": "primary", "openInNewTab": false },
  { "id": 2, "label": "Услуги", "url": "/services", "variant": "secondary", "openInNewTab": false }
]
```

**Example: Site Settings `contact` (non-repeatable)**
```json
{
  "phone": "+7 (495) 123-45-67",
  "address": "г. Москва, ул. Примерная, 1",
  "openingHours": "Пн–Вс 10:00–21:00",
  "coordinates": { "lat": 55.7558, "lng": 37.6176 },
  "yandexMapsUrl": "https://yandex.ru/maps/...",
  "email": "info@studio.com"
}
```

### Querying Component Data

```sql
-- Find homepages with primary hero button
SELECT * FROM homepages 
WHERE JSON_EXTRACT(hero_buttons, '$[*].variant') LIKE '%primary%';

-- Get coordinate latitude from site_setting
SELECT JSON_EXTRACT(contact, '$.coordinates.lat') FROM site_settings;

-- Filter services by SEO noIndex
SELECT * FROM services 
WHERE JSON_EXTRACT(seo, '$.noIndex') = true;
```

### JSON Indexing (MySQL 8.0+)

```sql
-- Virtual generated column for frequent queries
ALTER TABLE services ADD COLUMN seo_noindex BOOLEAN 
  GENERATED ALWAYS AS (JSON_EXTRACT(seo, '$.noIndex')) STORED;

CREATE INDEX idx_services_seo_noindex ON services (seo_noindex);
```

---

## Migration Notes (v4 → v5)

- Components in v5 work similarly to v4
- No `attributes` wrapper in REST responses affects component data access
- UID fields in components not supported — only in content types
- Component APIs unchanged for Content-Type Builder