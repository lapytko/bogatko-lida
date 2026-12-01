# Отчёт — Этап 4. Единый API-клиент и нормализатор Strapi 5

| | |
|---|---|
| **Дата** | 2026-12-01 |
| **Изменённые/созданные файлы** | `frontend/assets/js/modules/api.js`, `strapi.js` (новый), `data.js`, `app.js` (минимальная правка контракта), `frontend/tests/strapi.test.mjs`, `api-normalize.test.mjs` (новые) |

## Публичный контракт loadData()

```js
const { status, data, errors } = await loadData();
// status: { hero, siteSettings, services, portfolio, gallery, master, reviews, training, faqs } -> 'ok'|'empty'|'error'
// data:   { wa, tg, hero, sectionTitles, services, portfolio, gallery, master, reviews, training, contacts, faqs, footer, seo }
// errors: { <source>: message }
```

Каждый источник грузится параллельно и независимо; сбой одного не влияет на другие.

## Изменения

1. **strapi.js** (новый): `mediaUrl(media)` (абсолютный URL через `new URL(config.apiBaseUrl).origin`), `srcset(media)` (formats small/medium/large + оригинал), `normalizeEntry` (плоская запись, без `attributes`), `normalizeList` (data/results/array).
2. **api.js**: единый `request(path, params)` с AbortController-таймаутом и одним ретраем; ветка AbortError без необъявленной `label` (ReferenceError устранён); удалена обёртка `withTimeout`; явный `populate` для homepage/site-setting (heroImage, masterImage, heroButtons, benefits.icon, sectionTitles, seo.ogImage, logo, contact.coordinates, socialLinks); каждый `getXxx()` возвращает `{status, data, error}`; `loadAllData()` — `Promise.all`.
3. **data.js**: удалены все чтения `.attributes`; transform-функции принимают плоские записи, не подставляют данные по индексу и не возвращают `fallbackData` при пустом ответе; порядок — как вернул сервер (без клиентских пересортировок); `getImageUrl` удалён (единственная реализация — `strapi.js`, реэкспорт в `api.js`); `fallbackData` помечен deprecated и НЕ используется в transform.
4. **app.js**: `const result = await loadData(); window.siteData = result; const data = result.data;` — калькулятор/шторка получают `data` (render подключается на этапе 5).

## Тесты

`node --test "frontend/tests/*.test.mjs"` → **12/12 pass**:
- mediaUrl (null/строка/относительный/абсолютный), srcset (formats/пусто), normalizeEntry (без attributes), normalizeList (data/results/array);
- loadAllData: ok/empty/error статусы; HTTP 500 → error; AbortError → timeout-сообщение без ReferenceError.

## Проверки

- `grep -rn "\.attributes" frontend/assets/js` → 0 совпадений. ✓
- Единственное определение getImageUrl (реэкспорт из strapi.js). ✓
- fetchWithRetry/request без необъявленных переменных. ✓

## Откат

`git checkout -- frontend/assets/js/modules/api.js frontend/assets/js/modules/data.js frontend/assets/js/app.js` + удалить `strapi.js` и `frontend/tests/`.