# Strapi 5 Data Model

## Overview

This document defines the complete data model for a Strapi 5 CMS powering a single-page beauty-services website. The model consists of 2 Single Types, 6 Collection Types, and 6 reusable Components.

---

## Single Types

### Homepage

**API ID:** `homepage`  
**Draft & Publish:** Enabled  
**Description:** Manages the fixed-structure homepage content.

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| heroTitle | Text | Yes | min: 1, max: 100 | — | Main headline |
| heroDescription | Text | No | max: 500 | — | Sub-headline |
| heroImage | Media (image) | Yes | — | — | Hero background/banner |
| heroButtons | Repeatable Component (`shared.hero-button`) | No | — | [] | CTA buttons |
| rating | Decimal | No | min: 0, max: 5, step: 0.1 | — | Displayed rating (e.g., 4.9) |
| masterName | Text | No | max: 80 | — | Master/stylist name |
| masterDescription | Rich Text | No | — | — | Master bio |
| masterImage | Media (image) | No | — | — | Master photo |
| masterQuote | Text | No | max: 500 | — | Quote/testimonial |
| benefits | Repeatable Component (`shared.feature`) | No | — | [] | Benefit cards |
| sectionTitles | Component (`shared.section-titles`) | Yes | — | — | Section headings |
| seo | Component (`shared.seo`) | No | — | — | SEO meta |

### Site Settings

**API ID:** `site-setting`  
**Draft & Publish:** Enabled  
**Description:** Global site configuration.

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| studioName | Text | Yes | min: 1, max: 100 | — | Studio/brand name |
| contact | Component (`shared.contact`) | Yes | — | — | Embedded contact info |
| socialLinks | Component (`shared.social-links`) | No | — | — | Social media URLs |
| logo | Media (image) | Yes | — | — | Site logo |
| copyrightText | Text | No | max: 200 | — | Footer copyright |
| seo | Component (`shared.seo`) | No | — | — | Global SEO defaults |

---

## Collection Types

### Service

**API ID:** `service`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`, `name:asc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| name | Text | Yes | min: 2, max: 80 | — | Service name |
| slug | UID | Yes | target: name, unique | — | Auto-generated from name |
| description | Rich Text | No | — | — | Full description |
| price | Decimal | No | min: 0, precision: (10,2) | — | Base price |
| priceLabel | Text | No | max: 40 | — | e.g., "от 1500 ₽" |
| image | Media (image) | Yes | — | — | Service image |
| isActive | Boolean | Yes | — | true | Visibility toggle |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |

### Portfolio Work

**API ID:** `portfolio-work`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| title | Text | Yes | min: 1, max: 100 | — | Work title |
| category | Text | Yes | max: 40 | — | Free-text category (e.g., "Наращивание", "Маникюр") |
| beforeImage | Media (image) | Yes | — | — | Before photo |
| afterImage | Media (image) | Yes | — | — | After photo |
| description | Text | No | max: 500 | — | Optional details |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |
| isActive | Boolean | Yes | — | true | Visibility toggle |

> **Note:** `category` uses free text with max 40 chars validation instead of enum to allow flexible categorization without schema changes.

### Gallery Image

**API ID:** `gallery-image`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| image | Media (image) | Yes | — | — | Gallery photo |
| alt | Text | Yes | max: 125 | — | Accessibility alt text |
| caption | Text | No | max: 200 | — | Optional caption |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |
| isActive | Boolean | Yes | — | true | Visibility toggle |

### Review

**API ID:** `review`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`, `reviewDate:desc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| author | Text | Yes | min: 1, max: 100 | — | Reviewer name |
| reviewText | Text | Yes | min: 1, max: 1000 | — | Review content |
| rating | Integer | Yes | min: 1, max: 5 | — | Star rating |
| reviewDate | Date | Yes | — | — | Publication date |
| source | Enumeration | Yes | [2gis, yandex, instagram, telegram, other] | other | Source platform |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |
| isActive | Boolean | Yes | — | true | Visibility toggle |

### Training Course

**API ID:** `training-course`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| title | Text | Yes | min: 1, max: 100 | — | Course title |
| subtitle | Text | No | max: 150 | — | Short tagline |
| description | Rich Text | No | — | — | Full description |
| program | Repeatable Component (`shared.program-item`) | No | — | [] | Curriculum items |
| duration | Text | No | max: 50 | — | e.g., "2 дня" |
| price | Decimal | No | min: 0, precision: (10,2) | — | Course price |
| image | Media (image) | No | — | — | Course image |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |
| isActive | Boolean | Yes | — | true | Visibility toggle |

### FAQ

**API ID:** `faq`  
**Draft & Publish:** Enabled  
**Default Sort:** `sortOrder:asc`

| Field | Type | Required | Validation | Default | Notes |
|-------|------|----------|------------|---------|-------|
| question | Text | Yes | min: 1, max: 250 | — | FAQ question |
| answer | Rich Text | Yes | — | — | FAQ answer |
| sortOrder | Integer | Yes | min: 0 | 0 | Manual ordering |
| isActive | Boolean | Yes | — | true | Visibility toggle |

---

## Components

### shared.seo

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| metaTitle | Text | Yes | max: 60 | — |
| metaDescription | Text | Yes | max: 160 | — |
| ogImage | Media (image) | No | — | — |
| canonicalUrl | Text | No | URL format | — |
| noIndex | Boolean | Yes | — | false |

### shared.contact

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| phone | Text | Yes | regex: `^\+?[0-9\s()-]{7,20}$` | — |
| address | Text | Yes | max: 200 | — |
| openingHours | Text | Yes | max: 100 | — |
| coordinates | Component (`shared.coordinates`) | Yes | — | — |
| yandexMapsUrl | Text | No | URL format | — |
| email | Email | No | — | — |

### shared.coordinates

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| lat | Decimal | Yes | min: -90, max: 90 | — |
| lng | Decimal | Yes | min: -180, max: 180 | — |

### shared.social-links

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| telegramUrl | Text | No | URL format | — |
| instagramUrl | Text | No | URL format | — |
| whatsappUrl | Text | No | URL format | — |
| viberUrl | Text | No | URL format | — |

### shared.hero-button (repeatable)

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| label | Text | Yes | max: 40 | — |
| url | Text | Yes | URL format | — |
| variant | Enumeration | Yes | [primary, secondary] | primary |
| openInNewTab | Boolean | Yes | — | false |

### shared.feature (repeatable)

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| title | Text | Yes | max: 60 | — |
| description | Text | No | max: 300 | — |
| icon | Text / Media (image) | No | — | — |
| sortOrder | Integer | Yes | min: 0 | 0 |

### shared.program-item (repeatable)

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| text | Text | Yes | max: 200 | — |

### shared.section-titles

| Field | Type | Required | Validation | Default |
|-------|------|----------|------------|---------|
| servicesTitle | Text | Yes | max: 60 | "Услуги" |
| portfolioTitle | Text | Yes | max: 60 | "Работы" |
| galleryTitle | Text | Yes | max: 60 | "Галерея" |
| reviewsTitle | Text | Yes | max: 60 | "Отзывы" |
| trainingTitle | Text | Yes | max: 60 | "Обучение" |
| faqTitle | Text | Yes | max: 60 | "FAQ" |

---

## Relations

No cross-collection relations are required. All ordering is handled via `sortOrder` integer fields. Media fields reference the Strapi Media Library.

---

## Draft & Publish

All content types (Single Types and Collection Types) have **Draft & Publish enabled**. This allows content editors to preview changes before going live.

---

## Validation Summary

| Content Type | Required Fields | Unique Fields | Media Required |
|--------------|-----------------|---------------|----------------|
| Homepage | heroTitle, heroImage, sectionTitles | — | heroImage |
| Site Settings | studioName, contact, logo | — | logo |
| Service | name, slug, image | slug | image |
| Portfolio Work | title, category, beforeImage, afterImage | — | beforeImage, afterImage |
| Gallery Image | image, alt | — | image |
| Review | author, reviewText, rating, reviewDate | — | — |
| Training Course | title | — | — |
| FAQ | question, answer | — | — |

---

## Mermaid ER Diagram

```mermaid
erDiagram
    %% Single Types
    Homepage {
        string heroTitle
        string heroDescription
        media heroImage
        component heroButtons[]
        decimal rating
        string masterName
        richtext masterDescription
        media masterImage
        string masterQuote
        component benefits[]
        component sectionTitles
        component seo
    }

    SiteSetting {
        string studioName
        component contact
        component socialLinks
        media logo
        string copyrightText
        component seo
    }

    %% Collection Types
    Service {
        string name
        uid slug
        richtext description
        decimal price
        string priceLabel
        media image
        boolean isActive
        integer sortOrder
    }

    PortfolioWork {
        string title
        string category
        media beforeImage
        media afterImage
        string description
        integer sortOrder
        boolean isActive
    }

    GalleryImage {
        media image
        string alt
        string caption
        integer sortOrder
        boolean isActive
    }

    Review {
        string author
        string reviewText
        integer rating
        date reviewDate
        enum source
        integer sortOrder
        boolean isActive
    }

    TrainingCourse {
        string title
        string subtitle
        richtext description
        component program[]
        string duration
        decimal price
        media image
        integer sortOrder
        boolean isActive
    }

    FAQ {
        string question
        richtext answer
        integer sortOrder
        boolean isActive
    }

    %% Components (embedded, not separate tables)
    SEO {
        string metaTitle
        string metaDescription
        media ogImage
        string canonicalUrl
        boolean noIndex
    }

    Contact {
        string phone
        string address
        string openingHours
        component coordinates
        string yandexMapsUrl
        string email
    }

    Coordinates {
        decimal lat
        decimal lng
    }

    SocialLinks {
        string telegramUrl
        string instagramUrl
        string whatsappUrl
        string viberUrl
    }

    HeroButton {
        string label
        string url
        enum variant
        boolean openInNewTab
    }

    Feature {
        string title
        string description
        string/icon media icon
        integer sortOrder
    }

    ProgramItem {
        string text
    }

    SectionTitles {
        string servicesTitle
        string portfolioTitle
        string galleryTitle
        string reviewsTitle
        string trainingTitle
        string faqTitle
    }

    %% Relationships (composition via components)
    Homepage ||--o{ HeroButton : "heroButtons (repeatable)"
    Homepage ||--o{ Feature : "benefits (repeatable)"
    Homepage }|--|| SectionTitles : "sectionTitles"
    Homepage }|--|| SEO : "seo"

    SiteSetting }|--|| Contact : "contact"
    SiteSetting }|--|| SocialLinks : "socialLinks"
    SiteSetting }|--|| SEO : "seo"

    Contact }|--|| Coordinates : "coordinates"

    TrainingCourse ||--o{ ProgramItem : "program (repeatable)"

    %% Media references (not modeled as relationships)
    Service }|--|| Media : "image"
    PortfolioWork }|--|| Media : "beforeImage"
    PortfolioWork }|--|| Media : "afterImage"
    GalleryImage }|--|| Media : "image"
    TrainingCourse }|--|| Media : "image"
    Homepage }|--|| Media : "heroImage"
    Homepage }|--|| Media : "masterImage"
    SiteSetting }|--|| Media : "logo"
    SEO }|--|| Media : "ogImage"
```

---

## MySQL Database Configuration

### Connection Settings

**File:** `config/database.ts`

```javascript
export default ({ env }) => ({
  connection: {
    client: 'mysql2',
    connection: {
      host: env('DATABASE_HOST', '127.0.0.1'),
      port: env.int('DATABASE_PORT', 3306),
      database: env('DATABASE_NAME', 'strapi_cms'),
      user: env('DATABASE_USER', 'strapi'),
      password: env('DATABASE_PASSWORD', 'strapi'),
      ssl: env.bool('DATABASE_SSL', false),
    },
    pool: {
      min: env.int('DATABASE_POOL_MIN', 2),
      max: env.int('DATABASE_POOL_MAX', 10),
    },
    migrations: { directory: './database/migrations' },
  },
});
```

### Environment Variables (`.env`)

```env
DATABASE_CLIENT=mysql2
DATABASE_HOST=127.0.0.1
DATABASE_PORT=3306
DATABASE_NAME=strapi_cms
DATABASE_USER=strapi
DATABASE_PASSWORD=your_secure_password
DATABASE_SSL=false
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10
```

### MySQL Column Type Mapping

| Strapi Type | MySQL Column Type | Notes |
|-------------|-------------------|-------|
| Text (short) | `VARCHAR(255)` | Default for Text fields |
| Text (long) | `TEXT` | Rich Text, descriptions > 255 chars |
| UID | `VARCHAR(255)` | Unique index, slug field |
| Integer | `INT` | sortOrder, rating, etc. |
| Decimal | `DECIMAL(10,2)` | price fields |
| Boolean | `TINYINT(1)` | isActive, noIndex, etc. |
| Date | `DATE` | reviewDate |
| DateTime | `DATETIME(3)` | createdAt, updatedAt, publishedAt |
| Enumeration | `VARCHAR(50)` | source, variant |
| JSON | `JSON` | Component data, repeatable components |
| Media (relation) | `INT` (FK) | References `upload_file.id` |

### Required MySQL Settings

```sql
-- Database charset/collation (run before Strapi bootstrap)
CREATE DATABASE strapi_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Session settings for Strapi compatibility
SET GLOBAL sql_mode = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';
SET GLOBAL innodb_large_prefix = ON;
SET GLOBAL innodb_file_format = Barracuda;
SET GLOBAL innodb_file_per_table = ON;
```

### Indexes Created by Strapi

| Table | Index | Columns |
|-------|-------|---------|
| `services` | Unique | `slug` |
| `services` | Index | `isActive`, `sortOrder` |
| `portfolio_works` | Index | `isActive`, `sortOrder` |
| `gallery_images` | Index | `isActive`, `sortOrder` |
| `reviews` | Index | `isActive`, `sortOrder`, `reviewDate` |
| `training_courses` | Index | `isActive`, `sortOrder` |
| `faqs` | Index | `isActive`, `sortOrder` |
| All | Index | `publishedAt` (for draft/publish) |

---

## Strapi 5 Specific Notes

- **Flattened REST responses**: Strapi 5 returns data without the `attributes` wrapper (unlike v4). Response shape: `{ data: { id, attributes... } }` → `{ data: { id, ...fields } }`
- **UID field**: Auto-generates slug from target field (`name` for Service). Ensure uniqueness at database level (unique index on `slug`).
- **Components vs Dynamic Zones**: This model uses **components only** (no dynamic zones) for type safety and simpler frontend typing. Component data stored as JSON in MySQL.
- **Draft & Publish**: Enabled on all types. Published entries have `publishedAt` timestamp; drafts do not. Uses `publishedAt` column for filtering.
- **Media URLs**: Returned as absolute URLs when `APP_URL` is configured, otherwise relative.
- **MySQL JSON columns**: Components and repeatable components use MySQL `JSON` type (requires MySQL 5.7.8+ / 8.0+).