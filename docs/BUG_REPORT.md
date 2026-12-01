# BUG REPORT

**Project:** Bogatko Lida - Beauty Studio Website  
**Date:** 2026-12-01  
**Environment:** Local Development (Strapi + Static Frontend)

---

## Critical Bugs

### BUG-001: Strapi API Endpoints Return 404 Not Found
**Severity:** Critical  
**Component:** Backend (Strapi CMS)  
**Status:** Open  

**Description:**
All Strapi API endpoints return HTTP 404 when accessed from the frontend or directly via browser.

**Affected Endpoints:**
- `GET /api/homepage` - 404
- `GET /api/site-setting` - 404
- `GET /api/services` - 404
- `GET /api/portfolio-works` - 404
- `GET /api/gallery-images` - 404
- `GET /api/reviews` - 404
- `GET /api/training-courses` - 404
- `GET /api/faqs` - 404

**Error Response:**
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

**Impact:** Frontend falls back to hardcoded fallback data. No CMS content is displayed.

**Root Cause Hypothesis:**
1. Content types not published in Strapi admin
2. Public API permissions not configured
3. API routes not properly registered
4. Draft content not published (draftAndPublish: true)

**Reproduction:**
```bash
curl http://localhost:1337/api/homepage?populate=*
# Returns 404
```

**Workaround:** Frontend uses comprehensive fallback data from `data.js`

---

### BUG-002: Twitter Card Meta Tags Missing
**Severity:** High  
**Component:** Frontend (HTML)  
**Status:** Open  

**Description:**
Twitter Card meta tags are not present in the HTML head.

**Missing Tags:**
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="...">
<meta name="twitter:description" content="...">
<meta name="twitter:image" content="...">
```

**Impact:** Poor social sharing appearance on Twitter/X.

**Fix:** Add Twitter Card meta tags to `frontend/index.html`

---

### BUG-003: Open Graph Tags Timing Issue
**Severity:** Medium  
**Component:** Frontend (JavaScript/SEO)  
**Status:** Open  

**Description:**
Open Graph meta tags validation fails intermittently due to timing - tags may be updated by JavaScript after initial load.

**Impact:** SEO test flakiness.

**Fix:** Ensure all OG tags are present in initial HTML or wait for JS execution in tests.

---

## High Priority Bugs

### BUG-004: Responsive Grid Column Mismatches
**Severity:** High  
**Component:** Frontend (CSS)  
**Status:** Open  

**Description:**
CSS grid column counts don't match test expectations at various breakpoints.

**Affected Sections:**
| Section | Viewport | Expected | Actual |
|---------|----------|----------|--------|
| Price Bar | 1920px | 4 columns | 4 columns ✓ |
| Price Bar | 1024px | 2 columns | 4 columns ✗ |
| Services | 1920px | 3 columns | 3 columns ✓ |
| Services | 1024px | 2 columns | varies ✗ |
| Services | 768px | 1 column | varies ✗ |
| Master | 1920px | 2 columns | varies ✗ |
| Reviews | 1920px | 2 columns | varies ✗ |
| Training | 1920px | 3 columns | varies ✗ |
| Contacts | 1920px | 2 columns | varies ✗ |

**Root Cause:** CSS media queries may not match test viewport sizes exactly, or grid-template-columns values differ.

**Fix:** Align CSS breakpoints with test viewport definitions or update test expectations.

---

### BUG-005: Navigation Menu Hidden on Tablet Landscape (Firefox)
**Severity:** High  
**Component:** Frontend (CSS/JS)  
**Status:** Open  

**Description:**
Navigation menu (`.menu`) is hidden on tablet landscape (1024px) in Firefox but visible in Chromium/WebKit.

**Expected:** Menu visible at >= 1024px  
**Actual:** Menu hidden at 1024px in Firefox

**CSS Rule:**
```css
@media (max-width: 1024px) {
  .menu { display: none; }
}
```

**Issue:** 1024px viewport triggers the media query.

**Fix Options:**
1. Change breakpoint to `max-width: 1023px`
2. Use `< 1024px` in media query
3. Update test to use 1025px viewport

---

### BUG-006: Image Loading Failures at Certain Viewports
**Severity:** Medium  
**Component:** Frontend (Images)  
**Status:** Open  

**Description:**
Some images fail to load or are not visible at specific viewport/browser combinations.

**Affected:** 
- `all images should be visible` tests fail across multiple viewports
- Particularly on mobile viewports in Firefox

**Possible Causes:**
1. Lazy loading not triggering in test environment
2. Image paths incorrect for certain viewports
3. Network timing issues in test runner

---

## Medium Priority Bugs

### BUG-007: Visual Regression Baselines Missing
**Severity:** Medium  
**Component:** Test Infrastructure  
**Status:** Open  

**Description:**
No baseline screenshots exist for visual regression tests. All visual tests fail on first run.

**Impact:** Cannot detect visual regressions until baselines are established.

**Fix:** Run `npm run visual:update` to generate baseline screenshots.

**Affected Tests:** 98 visual regression tests (all failing)

---

### BUG-008: Visual Regression Full Page Screenshots Unstable
**Severity:** Medium  
**Component:** Test Infrastructure  
**Status:** Open  

**Description:**
Full page screenshots differ between runs due to:
- Loading overlay timing
- Animation states
- Dynamic content (date in footer)
- Font rendering differences between browsers

**Fix:** 
- Wait for animations to complete
- Mask dynamic content areas
- Use section-level screenshots instead of full page

---

### BUG-009: Cross-Viewport Visual Comparison Failures
**Severity:** Medium  
**Component:** Test Infrastructure  
**Status:** Open  

**Description:**
Cross-viewport comparison tests fail:
- Portfolio slider states comparison
- Calculator states comparison  
- FAQ open/closed states comparison

**Root Cause:** No baselines + viewport rendering differences.

---

### BUG-010: Console Errors from Failed API Calls
**Severity:** Low  
**Component:** Frontend (JavaScript)  
**Status:** Open  

**Description:**
Console shows API errors when Strapi is unavailable:
```
[API ERROR] Failed after 2 attempts: HTTP 404 Not Found
```

**Impact:** Test "should not have console errors on load" was flaky, now filters these out.

**Fix:** Either fix Strapi API or suppress expected error logging in production.

---

### BUG-011: Smooth Scrolling Test Flakiness
**Severity:** Low  
**Component:** Frontend (Navigation)  
**Status:** Open  

**Description:**
Smooth scrolling tests timeout on mobile/tablet viewports where menu is hidden.

**Fix:** Skip test on viewports < 1024px (already implemented).

---

### BUG-012: Menu Hover Effect Test on Mobile
**Severity:** Low  
**Component:** Frontend (Navigation)  
**Status:** Open  

**Description:**
Hover effect test fails on mobile where menu is hidden and hover doesn't apply.

**Fix:** Skip test on viewports < 1024px (already implemented).

---

## Low Priority / Technical Debt

### BUG-013: Test Selectors Brittle
**Severity:** Low  
**Component:** Tests  
**Status:** Open  

**Description:**
Some tests use brittle selectors that may break with minor HTML changes.

**Examples:**
- `.vkl button` - could match other button groups
- `.shtorka .do` - class names are generic
- `data-imya` attributes in Russian

**Recommendation:** Add `data-testid` attributes for stable selectors.

---

### BUG-014: Test Timeouts Too Aggressive
**Severity:** Low  
**Component:** Tests  
**Status:** Open  

**Description:**
Some tests fail due to timeout waiting for elements that take longer to render in certain browsers.

**Affected:** Sections rendering tests (Contacts, FAQ) - need longer wait for scroll into view.

**Fix:** Increase timeouts or use better waiting strategies.

---

### BUG-015: API Security Tests May Need Auth
**Severity:** Low  
**Component:** Backend  
**Status:** Open  

**Description:**
Some API security tests expect 401/403 but get 404 because endpoints don't exist.

**Affected:** Admin endpoint tests, file upload tests.

---

## Summary by Component

| Component | Critical | High | Medium | Low | Total |
|-----------|----------|------|--------|-----|-------|
| Backend (Strapi) | 1 | 0 | 0 | 1 | 2 |
| Frontend (HTML/CSS/JS) | 0 | 3 | 2 | 4 | 9 |
| Test Infrastructure | 0 | 0 | 3 | 2 | 5 |
| **Total** | **1** | **3** | **5** | **7** | **16** |

---

## Recommended Fix Order

1. **BUG-001** - Fix Strapi API (blocks CMS integration)
2. **BUG-002** - Add Twitter Card tags (SEO)
3. **BUG-004** - Fix responsive grid columns (layout)
4. **BUG-005** - Fix tablet navigation breakpoint (usability)
5. **BUG-003** - Fix OG tags timing (SEO)
6. **BUG-006** - Fix image loading (reliability)
7. **BUG-007** - Generate visual baselines (testing)
8. **BUG-008** - Stabilize visual tests (testing)
9. **BUG-013** - Improve test selectors (maintainability)
10. **BUG-014** - Adjust test timeouts (reliability)

---

## Verification Commands

```bash
# Verify Strapi API
curl http://localhost:1337/api/homepage?populate=*
curl http://localhost:1337/api/services

# Verify Twitter Card tags
grep -i "twitter:" bogatko-lida/frontend/index.html

# Verify OG tags
grep -i "og:" bogatko-lida/frontend/index.html

# Run responsive tests
cd bogatko-lida/e2e && npx playwright test tests/responsiveness.spec.ts --project=chromium-desktop

# Generate visual baselines
cd bogatko-lida/e2e && npm run visual:update

# Run visual regression tests
cd bogatko-lida/e2e && npx playwright test tests/visual-regression.spec.ts --project=chromium-desktop
```