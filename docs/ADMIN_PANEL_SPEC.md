# Strapi 5 Admin Panel Specification

## Overview

This document defines the admin panel configuration, user roles, content manager layout, and editorial workflow for the beauty-services CMS.

---

## User Roles & Permissions

### Roles

| Role | Description | Create | Read | Update | Delete | Publish | Unpublish |
|------|-------------|:------:|:----:|:------:|:------:|:-------:|:---------:|
| **Super Admin** | Full system access | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **Editor** | Content management | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ |
| **Author** | Draft content only | ✓ | ✓ | ✓* | ✗ | ✗ | ✗ |

*Author can only update their own drafts.

### Permission Matrix by Content Type

| Content Type | Editor | Author |
|--------------|:------:|:------:|
| Homepage (Single) | Full (CRUD + Publish) | Read only |
| Site Settings (Single) | Full (CRUD + Publish) | Read only |
| Service | Full | Create/Update own drafts |
| Portfolio Work | Full | Create/Update own drafts |
| Gallery Image | Full | Create/Update own drafts |
| Review | Full | Create/Update own drafts |
| Training Course | Full | Create/Update own drafts |
| FAQ | Full | Create/Update own drafts |
| Media Library | Upload/Manage | Upload only |

---

## Content Manager Layout

### Homepage (Single Type)

**Tab: Hero Section**
- heroTitle (Text, required) — *Main headline*
- heroDescription (Text, 3 rows) — *Sub-headline*
- heroImage (Media, required) — *Hero background*
- heroButtons (Repeatable Component) — *CTA buttons*

**Tab: Master Profile**
- masterName (Text)
- masterDescription (Rich Text)
- masterImage (Media)
- masterQuote (Text, 3 rows)

**Tab: Benefits**
- benefits (Repeatable Component: Feature)

**Tab: Section Headings**
- sectionTitles (Component: Section Titles) — *All 6 fields required*

**Tab: SEO**
- seo (Component: SEO)

**Sidebar:**
- Draft/Publish status
- PublishedAt timestamp
- Version history

---

### Site Settings (Single Type)

**Tab: General**
- studioName (Text, required)
- logo (Media, required)
- copyrightText (Text)

**Tab: Contact**
- contact (Component: Contact)
  - phone, address, openingHours, coordinates, yandexMapsUrl, email

**Tab: Social Media**
- socialLinks (Component: Social Links)

**Tab: SEO**
- seo (Component: SEO)

---

### Service (Collection Type)

**List View Columns:**
- name (sortable)
- slug
- price
- priceLabel
- isActive (toggle)
- sortOrder (editable inline)
- publishedAt

**Edit View Sections:**

**Main:**
- name (Text, required, max 80)
- slug (UID, auto from name, required, unique)
- description (Rich Text)

**Pricing:**
- price (Number, decimal, min 0)
- priceLabel (Text, max 40, placeholder: "от 1500 ₽")

**Media:**
- image (Media, required, single image)

**Settings:**
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

**Sidebar:**
- Draft/Publish
- SEO (if needed — not in model, but can add)

---

### Portfolio Work (Collection Type)

**List View Columns:**
- title
- category
- isActive (toggle)
- sortOrder
- publishedAt

**Edit View:**

**Main:**
- title (Text, required, max 100)
- category (Text, required, max 40) — *Helper: "Наращивание, Маникюр, Дизайн..."*

**Images:**
- beforeImage (Media, required)
- afterImage (Media, required)

**Details:**
- description (Text, max 500, 4 rows)

**Settings:**
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

---

### Gallery Image (Collection Type)

**List View Columns:**
- image (thumbnail preview)
- alt
- caption
- isActive
- sortOrder

**Edit View:**
- image (Media, required)
- alt (Text, required, max 125) — *Helper: "Описание для доступности"*
- caption (Text, max 200)
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

---

### Review (Collection Type)

**List View Columns:**
- author
- rating (stars display)
- source (badge)
- reviewDate
- isActive
- sortOrder

**Edit View:**

**Content:**
- author (Text, required, max 100)
- reviewText (Text, required, max 1000, 5 rows)
- rating (Number, required, min 1, max 5) — *Render as star selector*
- reviewDate (Date, required)

**Source:**
- source (Enumeration, required)
  - 2GIS
  - Yandex Maps
  - Instagram
  - Telegram
  - Other

**Settings:**
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

---

### Training Course (Collection Type)

**List View Columns:**
- title
- subtitle
- duration
- price
- isActive
- sortOrder

**Edit View:**

**Main:**
- title (Text, required, max 100)
- subtitle (Text, max 150)
- description (Rich Text)

**Program:**
- program (Repeatable Component: Program Item)
  - text (Text, required, max 200)

**Details:**
- duration (Text, max 50, placeholder: "2 дня")
- price (Number, decimal, min 0)
- image (Media, optional)

**Settings:**
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

---

### FAQ (Collection Type)

**List View Columns:**
- question
- isActive
- sortOrder

**Edit View:**
- question (Text, required, max 250)
- answer (Rich Text, required)
- isActive (Boolean, default true)
- sortOrder (Integer, min 0, default 0)

---

## Field Hints & Descriptions

Configure in Content-Type Builder → Edit field → Advanced → Description.

| Field | Hint Text |
|-------|-----------|
| Service.priceLabel | "Отображаемая цена, напр. 'от 1500 ₽'" |
| Portfolio.category | "Категория работы: Наращивание, Маникюр, Дизайн, Педикюр..." |
| Review.rating | "1–5 звёзд" |
| Review.source | "Платформа, где оставлен отзыв" |
| TrainingCourse.program | "Пункты программы курса, по одному на строку" |
| Homepage.heroButtons | "Максимум 3 кнопки" |
| Homepage.sectionTitles | "Заголовки всех секций главной страницы" |
| SiteSettings.contact.coordinates | "Широта и долгота в десятичных градусах" |
| SiteSettings.socialLinks.whatsappUrl | "Формат: https://wa.me/7XXXXXXXXXX" |

---

## Media Library Organization

### Folder Structure
```
/uploads
  /hero           # Homepage hero images
  /services       # Service images
  /portfolio      # Before/after images
  /gallery        # Gallery images
  /training       # Course images
  /master         # Master profile images
  /logo           # Site logo
  /seo            # OG images
  /misc           # Other
```

### Naming Convention
- Original filename preserved
- Strapi adds hash: `hero-image_abc123.jpg`
- Use descriptive filenames before upload

### Image Optimization
- Enable `strapi-plugin-responsive-images` or similar
- Auto-generate: thumbnail (156px), small (500px), medium (750px), large (1000px)
- Max upload size: 10MB
- Allowed formats: jpg, jpeg, png, webp, avif

---

## Sortable Collections

Strapi 5 does not include native drag-and-drop sorting for collection types.

### Current Approach: sortOrder Field
- Integer field on each collection type
- Default: 0
- Manual entry in edit view
- List view: editable inline (double-click)

### Recommended Plugin: `strapi-plugin-sortable`
```bash
npm install strapi-plugin-sortable
```

**Configuration:**
```javascript
// config/plugins.js
export default {
  sortable: {
    enabled: true,
    config: {
      contentTypes: ['service', 'portfolio-work', 'gallery-image', 'review', 'training-course', 'faq']
    }
  }
}
```

### Alternative: Custom Admin Panel Extension
For full control, create a custom admin panel plugin with react-beautiful-dnd.

---

## Preview URL Configuration

**File:** `config/admin.ts`

```javascript
export default {
  head: {
    favicon: '/favicon.ico'
  },
  theme: {
    colors: {
      primary100: '#fef3f2',
      primary200: '#fde8e6',
      primary500: '#e85d4f',
      primary600: '#d14a3d',
      primary700: '#b83d32'
    }
  },
  preview: {
    enabled: true,
    url: process.env.FRONTEND_URL || 'http://localhost:3000',
    paths: {
      homepage: '/',
      service: '/services/:slug',
      portfolioWork: '/portfolio/:id',
      trainingCourse: '/training/:id'
    }
  }
}
```

**Preview Button:** Appears in edit view sidebar for published entries.

---

## Content Workflow

### Draft → Publish Flow

1. **Create Draft**: Editor creates new entry → status: Draft
2. **Edit Draft**: Multiple edits, auto-save
3. **Preview**: Click "Preview" button → opens frontend preview URL with `?preview=true`
4. **Publish**: Click "Publish" → status: Published, `publishedAt` set
5. **Unpublish**: Click "Unpublish" → status: Draft, `publishedAt` cleared

### Version History
- Available for all types with Draft & Publish
- View in sidebar → "Versions"
- Restore previous version creates new draft

### Scheduled Publishing (Future)
- Not in core Strapi 5
- Use cron job + webhook or plugin for scheduled publish

---

## Custom Field Components (Optional)

### Star Rating Input
Replace number input for Review.rating:

```javascript
// src/admin/extensions/StarRating/StarRating.jsx
import React from 'react';
import { Input, Stack } from '@strapi/design-system';

export const StarRating = ({ value, onChange, disabled, max = 5 }) => (
  <Stack>
    {[...Array(max)].map((_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => !disabled && onChange(i + 1)}
        disabled={disabled}
        aria-label={`${i + 1} star${i > 0 ? 's' : ''}`}
        style={{ fontSize: '1.5rem', background: 'none', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer' }}
      >
        {i < value ? '★' : '☆'}
      </button>
    ))}
    <input type="hidden" value={value} onChange={(e) => onChange(Number(e.target.value))} />
  </Stack>
);
```

Register in `src/admin/app.tsx`.

---

## Validation Messages (Russian)

Configure in Content-Type Builder → Field → Advanced → Custom validation message.

| Field | Message |
|-------|---------|
| Service.name.required | "Название услуги обязательно" |
| Service.name.minLength | "Минимум 2 символа" |
| Service.slug.unique | "Услуга с таким слагом уже существует" |
| Portfolio.category.required | "Категория обязательна" |
| Review.rating.min | "Минимум 1 звезда" |
| Review.rating.max | "Максимум 5 звезд" |
| FAQ.question.required | "Вопрос обязателен" |
| Homepage.heroTitle.required | "Заголовок главной страницы обязателен" |

---

## Internationalization (i18n) — Not Required

Current spec: Single language (Russian). If i18n needed later:
1. Enable i18n plugin
2. Add locales (ru, en)
3. Mark fields as "Localizable" per content type
4. Update API queries with `locale` parameter

---

## Backup & Maintenance

### Database Backup (MySQL)

```bash
# Full database backup
mysqldump -h localhost -u strapi -p strapi_cms > backup_$(date +%F).sql

# Backup with compression
mysqldump -h localhost -u strapi -p strapi_cms | gzip > backup_$(date +%F).sql.gz

# Backup specific tables only (content + media)
mysqldump -h localhost -u strapi -p strapi_cms \
  services portfolio_works gallery_images reviews training_courses faqs \
  components homepage site_setting upload_file upload_folder > content_backup_$(date +%F).sql

# Restore
gunzip -c backup_2026-01-15.sql.gz | mysql -h localhost -u strapi -p strapi_cms
```

### SQLite (dev) — Legacy Reference
```bash
cp .tmp/data.db backup_$(date +%F).db
```

### Media Backup
```bash
tar -czf media_backup_$(date +%F).tar.gz public/uploads
```

### Strapi Export/Import (Content)
Use `strapi export` / `strapi import` CLI commands for content migration between environments.

---

## Environment-Specific Admin Config

### Development
```javascript
// config/env/development/admin.ts
export default {
  preview: { url: 'http://localhost:3000' },
  theme: { colors: { primary500: '#e85d4f' } }
}
```

### Production
```javascript
// config/env/production/admin.ts
export default {
  preview: { url: 'https://yourdomain.com' },
  theme: { colors: { primary500: '#e85d4f' } },
  // Disable draft preview indexing
  robots: 'noindex, nofollow'
}
```

---

## Audit Log (Plugin)

Install `strapi-plugin-audit-log` for tracking admin actions:
- Who published what and when
- Field-level changes
- Login attempts

---

## Checklist for Launch

- [ ] All content types created in Content-Type Builder
- [ ] Components created and linked
- [ ] Roles configured (Editor, Author)
- [ ] Permissions set per role
- [ ] Media folders created
- [ ] Field descriptions/hints added
- [ ] Validation messages in Russian
- [ ] Preview URLs configured
- [ ] CORS configured for frontend domain
- [ ] Rate limiting enabled
- [ ] API tokens created for frontend
- [ ] Webhooks configured for rebuilds
- [ ] Backup strategy documented
- [ ] Admin panel theme branded