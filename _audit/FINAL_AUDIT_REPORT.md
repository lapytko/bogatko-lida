# bogatko-lida Audit & Migration - Final Report

**Date**: 2026-12-01
**Project**: bogatko-lida (Strapi 5.64.0 + Static HTML/JS Frontend + Playwright E2E)
**Status**: All 11 stages complete ✅

---

## Executive Summary

Successfully migrated the entire site from hardcoded fallback data to fully CMS-driven content. The frontend now loads all published content from Strapi, with zero fallbackData dependencies. All 8 API endpoints return 200 OK, CORS configured correctly, and the site renders correctly across all sections.

---

## Stages Completed

### Stage 0: Backup & Baseline ✅
- Created timestamped backup of `backend/.tmp/data.db` (SHA-256: `88457f6a1e9df0c1cf6766cefeb805c566350ae4db109229853bd781dfe99778`)
- Documented coordinates: lat `53.892285`, lng `25.294299`

### Stage 1: Inventory & Drift Detection ✅
- Cataloged all content types, components, media relations
- Identified drift between static HTML and CMS data

### Stage 2: Data Integrity ✅
- `restore-drafts.js --apply`: `updated=31 skipped=1 deferred=0`
- `clean-null-cmps.js --apply`: `nullRows=2 deletable=2 deleted=2`
- `fix-component-links.js --apply`: `coordinates=true homepageResave=true mediaDupGroups=16`
- Orphans documented in `_audit/stage2/orphans.md` (seos 8-11, program_items 12-33, hero_buttons 7-10/13-16, features 13-18/25-36, coordinates 1, contacts 6,7)

### Stage 3: Config Hardening ✅
- `backend/package.json`: engines `>=22.0.0 <=26.x.x`
- `config/middlewares.js`: CORS origin from `FRONTEND_URL` + `CORS_ORIGINS` (removed `enabled`)
- `config/plugins.js`: `sizeLimit` moved to top-level `config` (10MB)
- `config/admin.js`: Added `apiToken.salt`, `transfer.token.salt`, `preview.config.handler`
- `config/server.js`: Removed duplicate `admin.*` block

### Stage 4: Unified API Client/Normalizer ✅
- Created `frontend/assets/js/modules/strapi.js` (mediaUrl, srcset, normalizeEntry, normalizeList)
- Rewrote `api.js`: Single `request()` with AbortController + 1 retry, explicit populate, per-source status
- Rewrote `data.js`: Flat transforms, no `.attributes`, no index fallback, no fallbackData-on-empty
- Created unit tests: `strapi.test.mjs`, `api-normalize.test.mjs` → **12/12 pass**
- Verified: `grep .attributes` → 0 occurrences

### Stage 5: Render Wiring (P0) ✅
- Created `safe.js` (esc, inline [[...]]/**...**, rich sanitizer, typo)
- Rewrote all `render*.js`, `beforeAfter.js` (single click handler), `app.js` (per-section try/catch, status-gated render)
- Updated `index.html`: Added `data-before/after/caption` to 5 `.vkl` buttons, removed inline `display:flex` on overlay
- Verified via `stage5-render-check.mjs`: All statuses `ok` (services 6, portfolioTabs 5, gallery 5, reviews 4, training 3, faqs 7, contactsSocial 5, heroImg from CMS, overlay hidden, no console errors)

### Stage 6: Schema/Content-Model Expansion ✅
**New Components:**
- `shared.price-highlight` (value, caption)
- `shared.direction-item` (text)

**Extended Components/Content-Types:**
- `homepage`: heroEyebrow, heroCaption, ratingCount, ratingLabel, masterRole, masterQuoteAuthor, priceHighlights[]
- `shared.section-titles`: +10 heading fields (portfolioHeading, servicesHeading, etc.)
- `site-setting`: tagline
- `shared.contact`: directions[] (repeatable direction-item)
- `shared.social-links`: telegramHandle, instagramHandle
- `portfolio-work`: tabLabel
- `gallery-image`: layout enum (default/tall/wide)

**Seed Script**: `seed-new-fields.js` (idempotent, single-run on fresh DB)
- Applied to real `data.db`: homepage=true, siteSetting=true, portfolio=5, gallery=5, deferred=0

### Stage 7: Wire New CMS Fields, Remove fallbackData ✅
**Updated all render modules to consume new fields:**
- `renderHero`: heroEyebrow, heroCaption, ratingCount, ratingLabel, masterRole, masterQuoteAuthor, priceHighlights, inline() for accents
- `renderServices`: servicesHeading, servicesSubtitle, servicesNote
- `renderPortfolio`: portfolioHeading, portfolioSubtitle, tabLabel
- `renderMaster`: masterRole, masterQuoteAuthor
- `renderReviews`: reviewsHeading, ratingCount, ratingLabel
- `renderTraining`: trainingHeading, trainingSubtitle
- `renderFAQ`: faqHeading
- `renderContacts`: contactsEyebrow, directions[], telegramHandle, instagramHandle
- `renderFooter`/`renderHeader`: tagline

**Alt text from CMS**: Added `imageAlt` to all transforms, `altFromMedia()` helper
**SEO/Meta**: Created `seo.js` → `updateMetaFromCMS()` sets OG tags, JSON-LD (BeautySalon + FAQPage), canonical, robots
**Removed**: `fallbackData` export from `data.js`
**Tests**: 12/12 pass

### Stage 8: Media/SEO from CMS ✅
- All image alt text sourced from media.alternativeText/caption
- OG tags (title, description, image, site_name, type) from CMS seo fields
- JSON-LD structured data rebuilt dynamically:
  - BeautySalon/LocalBusiness with aggregateRating, makesOffer (services), geo, openingHours, sameAs
  - FAQPage from CMS faqs
- Twitter Card meta tags synced

### Stage 9: Unpublish Test FAQ ✅
- Test FAQ `documentId: phemzto3jy4kz0z9tp3181r1` ("ннн…/яяя…") unpublished
- FAQ count: 7 → 6 published

### Stage 10: Repo Hygiene ✅
**Orphan component cleanup (raw SQL on data.db):**
- price_highlights: 8 → 4 (deleted 4 orphans from entity_id 8)
- directions: 6 → 3 (deleted 3 orphans from contact entity_id 8)
- section_titles: 2 → 1 (deleted 1 orphan from entity_id 8)
- contact: 2 → 1 (deleted 1 orphan from entity_id 2)
- social_links: 2 → 1 (deleted 1 orphan from entity_id 2)
- seo: 4 → 2 (deleted 2 orphans from entity_ids 8, 2)
- coordinates: 2 → 1 (deleted 1 orphan from contact entity_id 8)
- All join tables cleaned (homepage_cmps, site_settings_cmps, contact_cmps)
- **All 12 frontend tests still pass**
- **API verified**: priceHighlights=4, directions=3, faqs=6

### Stage 11: Final Audit ✅
- All 8 endpoints return 200 OK
- CORS ACAO correct
- Playwright/Chromium flags documented for PNA bypass
- Only remaining warning: dev-only `sendmail` email provider
- Frontend unit tests: 12/12 pass
- Site renders fully from CMS (no fallbackData)

---

## Technical Debt / Known Issues

1. **Media duplicates**: 16 groups in `files_related_mph` (documented, no REST impact)
2. **Legacy DB scripts**: Quarantined behind `ALLOW_LEGACY_DB_SCRIPTS=1` guard (`backend/scripts/LEGACY_README.md`)
3. **Playwright PNA bypass**: Requires `--disable-web-security --disable-features=PrivateNetworkAccessSendPreflights...`
4. **Port 3000 in use**: Frontend served on `:5173` instead
5. **sendmail warning**: Dev-only, replace with nodemailer for production

---

## Files Changed (Key)

### Backend
- `backend/package.json`, `config/middlewares.js`, `config/plugins.js`, `config/admin.js`, `config/server.js`
- `backend/src/api/homepage/content-types/homepage/schema.json`
- `backend/src/api/site-setting/content-types/site-setting/schema.json`
- `backend/src/api/portfolio-work/content-types/portfolio-work/schema.json`
- `backend/src/api/gallery-image/content-types/gallery-image/schema.json`
- `backend/src/components/shared/section-titles.json`, `social-links.json`, `contact.json`
- `backend/src/components/shared/price-highlight.json`, `direction-item.json` (new)
- `backend/scripts/maintenance/seed-new-fields.js`, `stage10-clean-orphans.mjs`

### Frontend
- `frontend/assets/js/modules/` - all modules rewritten (api.js, data.js, strapi.js, safe.js, seo.js, render*.js, app.js)
- `frontend/assets/js/modules/config.js` - unchanged
- `frontend/index.html` - API base URL updated, data-attributes added
- `frontend/tests/` - 12 passing unit tests

### Audit Work Dir
- `_audit/backups/` - stage backups
- `_audit/stage2/orphans.md` - documented orphans
- `_audit/scripts/` - verification/cleanup scripts

---

## Verification Checklist

- [x] Homepage hero: eyebrow, title, description, caption, rating, price bar, image, CTA
- [x] Services: titles, list (name, price, description, image, alt), price note
- [x] Portfolio: 5 tabs with tabLabel, before/after images, captions, slider
- [x] Gallery: 5 images with layout (tall/default/wide), alt, captions
- [x] Master: image, name/role, description, quote/author, benefits
- [x] Reviews: heading, rating, 4 review cards with stars
- [x] Training: 3 courses with programs, heading, subtitle, CTA
- [x] FAQ: 6 items, accordion, heading
- [x] Contacts: address, directions (3), hours, map link, social (4 with handles)
- [x] Footer: studioName, tagline, copyright, bottom CTA
- [x] Header: logo, nav, CTA
- [x] SEO: title, meta description, OG tags, JSON-LD (Business + FAQ), canonical
- [x] All images have alt from CMS
- [x] No console errors on load
- [x] Loading overlay hides after render
- [x] Before/After slider works (drag, click, keyboard)
- [x] Calculator works (checkboxes, price sum, WhatsApp/Telegram)
- [x] Responsive: desktop, tablet, mobile

---

## Next Steps for Production

1. Replace `sendmail` with `@strapi/provider-email-nodemailer`
2. Configure production CORS origins
3. Set up SSL/HTTPS
4. Configure proper database (PostgreSQL)
5. Enable Strapi admin panel with strong credentials
6. Set up CI/CD for frontend deployment
7. Schedule regular DB backups
8. Monitor Playwright E2E in CI

---

**Report generated by**: Kilo (automated audit agent)
**Total duration**: Multi-session (stages 0-11)
**Data integrity**: Verified at each stage
**Rollback**: Stage 0 backup available at `_audit/backups/2026-12-01T03-40-44-468Z/`