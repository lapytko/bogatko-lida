# Технический аудит проекта `bogatko-lida`

| | |
|---|---|
| **Дата аудита** | 2026-12-01 |
| **Аудируемый репозиторий** | `lapytko/bogatko-lida`, коммит `f6f1716` («strapi implement»), shallow-клон |
| **Исходный макет** | `maltode/chernovik/bogatko-lida`, коммит `47c57df` (один `index.html` + изображения) |
| **Режим** | Только чтение. Исходники пользовательского репозитория и его база не изменялись |

## Границы исследования (что именно проверено и чем)

**Подтверждено по коду и конфигурации:** весь `backend/src`, `backend/config`, `backend/scripts`, весь `frontend/`, `e2e/` (конфиг, тесты, артефакты падений), `docs/`.

**Подтверждено динамически на копии:** я скопировал закоммиченный `backend/.tmp/data.db` в изолированную папку, запустил на копии Strapi 5.64.0 (порт 1399) и выполнил:
- те же REST-запросы, что делает `frontend/assets/js/modules/api.js`;
- запросы Content Manager API (как Edit View) под тестовым админом, созданным **только в копии БД**.

**Не удалось / не проверялось:**
1. Живая база пользователя. Анализ идёт по снимку БД из коммита `f6f1716`. Если у вас на машине данные ушли вперёд, цифры могут отличаться (логика выводов — нет).
2. Браузерный Admin UI. Пустую страницу Edit View я **не воспроизводил глазами**: подтверждён серверный ответ, на который опирается Edit View (раздел 5), но визуальное проявление нужно подтвердить в браузере. Это включено в промт этапа 1.
3. Веб-страницы GitHub закрыты для автоматического чтения; оба репозитория прочитаны через `git clone`.
4. Видимость репозитория (публичный/приватный) мне неизвестна — от этого зависит оценка ISS-05.

---

# Раздел 1. Общая оценка проекта

**Архитектура.** Монорепозиторий из четырёх частей: `backend/` (Strapi 5), `frontend/` (статический HTML + Vanilla JS ES-модули, подтверждено), `e2e/` (Playwright), `docs/` (≈6 600 строк отчётов, часть из которых противоречит коду).

**Технологии (установлено, не предположено).**
- Strapi **5.64.0** (`backend/package.json`, `node_modules/@strapi/strapi`), JavaScript (не TypeScript), запущен на Node 22.23.5 в моей среде.
- БД в dev: SQLite (`better-sqlite3`), файл `backend/.tmp/data.db`. Для Postgres/MySQL есть конфиг и init-SQL (не используются).
- Плагины: `users-permissions`, `upload` (local), `i18n` (только `ru`), `cloud`. Кастомных плагинов, lifecycle-хуков, политик, кастомной логики контроллеров/сервисов **нет** — контроллеры и сервисы это голые `createCoreController/createCoreService`.
- Frontend: без сборки, `npx serve frontend -l 3000`. Базовый URL API берётся из `<meta name="api-base-url" content="http://localhost:1337/api">`.

**Структура CMS.** 2 Single Types (`homepage`, `site-setting`), 6 Collection Types (`service`, `portfolio-work`, `gallery-image`, `review`, `training-course`, `faq`), 8 компонентов `shared.*`. Dynamic Zones и Relations между типами **отсутствуют**, локализация фактически не используется (ни один тип не localized). Draft & Publish включён везде.

**Данные (снимок БД).** 31 сидированный документ + 1 запись, созданная вручную через админку (FAQ «ннн…» / «яяя…», `documentId phemzto3…`).

**Текущее состояние интеграции.**
- REST API работает: все 8 эндпоинтов отвечают 200 и отдают данные (включая запись, созданную в админке).
- Frontend **получает** данные, но **нигде не отображает**: ни один `render*`-модуль не импортируется (ISS-01). Сайт — это статический `index.html`, которому CMS не нужна.
- Edit View: для всех сидированных документов Content Manager в режиме `draft` возвращает пустой объект (ISS-02).

**Ключевые проблемы:** ISS-01 (рендер не подключён), ISS-02 (нет draft-версий у сидированных документов), ISS-03 (сырой SQL в обход Strapi), ISS-04 (`contact.coordinates` не связан), массовый hardcode бизнес-контента (ISS-06) и ряд дефектов обработки данных на frontend.

**Общая техническая оценка.** Backend-слой в целом работоспособен и схемы согласованы с Content Manager (конфигурации Edit View в `strapi_core_store_settings` совпадают со схемами). Основная часть проблем — не в схемах, а в двух вещах: (а) данные в БД записаны в обход Document Service и потому «неполные» с точки зрения Strapi 5; (б) frontend подключён к CMS только на уровне `fetch`. Внутренние отчёты в `docs/` (`CONTENT_COVERAGE.md`, `EDIT_VIEW_FIX.md`) помечают то, что не работает, как «DONE/ИСПРАВЛЕНО» — им нельзя доверять без перепроверки.

---

# Раздел 2. Архитектурная схема (фактическая)

```mermaid
flowchart LR
  subgraph FE["frontend/ (статика, :3000)"]
    HTML["index.html<br/>ВЕСЬ бизнес-контент зашит здесь<br/>+ JSON-LD, meta, OG"]
    APP["assets/js/app.js<br/>loadData() → window.siteData<br/>initObserver / initBeforeAfter / initCalculator"]
    API["modules/api.js<br/>fetchWithRetry, 8 getXxx(), buildUrl,<br/>getImageUrl (дубль в data.js)"]
    DATA["modules/data.js<br/>fallbackData (копия всего сайта)<br/>transformXxx()"]
    REND["modules/render*.js (11 шт.)<br/>НЕ ИМПОРТИРУЮТСЯ НИКЕМ<br/>= мёртвый код"]
    HTML --> APP --> DATA --> API
    DATA -. "результат не доходит до DOM" .-x REND
  end
  subgraph BE["backend/ Strapi 5.64.0 (:1337)"]
    RT["src/api/*/routes/*.js<br/>кастомные GET-роуты, auth:false<br/>(заменяют core-роутеры; Public-права в БД пусты)"]
    CTRL["core controllers / services<br/>(без кастомной логики)"]
    CT["8 Content Types + 8 components shared.*"]
    CM["Content Manager API → Admin Edit View"]
  end
  DB[("SQLite .tmp/data.db<br/>строки без draft-пары,<br/>дубли связей, NULL component_type")]
  MEDIA[["public/uploads (local provider)"]]
  SCR["backend/scripts/*.js + check-*.js<br/>СЫРОЙ SQL / better-sqlite3 → БД<br/>в обход Document Service"]
  API -->|"GET /api/... ?populate&filters&sort"| RT --> CTRL --> CT --> DB
  CT --> MEDIA
  CM --> CT
  SCR -. "правят таблицы напрямую" .-> DB
```

Нестандартные элементы: (1) мёртвый слой `render*`; (2) `fallbackData` в `data.js` — полная копия сайта в JS; (3) кастомные роуты с `auth:false` вместо Public-прав; (4) скрипты, пишущие в БД напрямую.

---

# Раздел 3. Реестр обнаруженных проблем

Статус: **[П]** подтверждено (код или динамическая проверка), **[В]** вероятно / требует проверки в браузере или по документации Strapi.

| ID | Приоритет | Проблема | Подтверждение | Затронутые файлы / сущности | Влияние |
|---|---|---|---|---|---|
| ISS-01 | **P0** | `app.js` загружает данные, но не вызывает ни один `render*`; модули `renderHero/Services/Portfolio/Gallery/Master/Reviews/Training/FAQ/Contacts/Footer/Header` нигде не импортированы. Результат кладётся в `window.siteData` и больше не используется | **[П]** `grep` по `frontend/`: 0 использований; `app.js` (27 строк); 9/9 e2e-тестов «render … from Strapi» падают (`e2e/test-results/strapi-data-*`, «Expected >0, Received 0») | `frontend/assets/js/app.js`, `modules/render*.js` | Любая правка в CMS не меняет сайт. Главная причина жалобы «записи не появляются» |
| ISS-02 | **P1** | У всех 31 сидированных документов нет `draft`-строки (только `published`). Content Manager в режиме `status=draft` (так открывается Edit View) возвращает `data: {}` и `availableStatus: []` | **[П]** на копии БД: `GET /content-manager/.../?status=draft` → пустой объект для homepage, site-setting, service, training-course, faq, portfolio-work; `?status=published` → полные данные. Контрпример: FAQ, созданный через админку (draft id 9 + published id 10) открывается с данными. `GET /api/homepage?status=draft` → 404 | БД: таблицы `homepage, site_settings, services, portfolio_works, gallery_images, reviews, training_courses, faqs` | Пустой/неработающий Edit View. Визуальное проявление в UI — **[В]** |
| ISS-03 | **P1** | Данные записывались/«чинились» сырым SQL и `strapi.db.query`, минуя Document Service: `DELETE FROM homepage`, `INSERT INTO *_cmps`, `INSERT INTO files_related_mph`, `UPDATE ... component_type`. Это первопричина ISS-02, ISS-04, ISS-07, ISS-08 | **[П]** `backend/scripts/fix-all-data.js` (стр. 16–249), `fix-edit-view.js`, `backend/clean-db.js` (better-sqlite3 `DELETE`), `link-media-db.js`, `seed-all.js` | `backend/scripts/*`, `backend/*.js` | Повторный запуск порождает новые дубли/сирот; `fix-all-data.js:249` удаляет FAQ по маске `'%нннннн%'` — это ваша тестовая запись |
| ISS-04 | **P1** | `site-setting.contact.coordinates` — **обязательный** вложенный компонент, но связь отсутствует: `components_shared_contacts_cmps` пуста (0 строк), строка в `components_shared_coordinates` осиротела. API отдаёт `contact.coordinates: null` | **[П]** SQL + `GET /api/site-setting?populate[contact][populate]=coordinates` → `"coordinates": null` | БД; схема `shared.contact` (`coordinates required:true`) | Frontend всегда берёт координаты из fallback. В админке при сохранении Site Settings возможна ошибка валидации обязательного поля |
| ISS-05 | **P1** (если репо публичный) | В git закоммичены: `backend/.env` (секреты, хоть и dev-значения), `backend/.tmp/data.db` (хеш админа `admin@bogatko.local`, 3 API-токена), `backend/node_modules` (181 319 файлов, 1.5 ГБ) и `e2e/node_modules`. `.gitignore` игнорирует только `frontend/node_modules/` и `dist/` | **[П]** `git ls-files`; `.gitignore` (5 строк); в `.env` написано «NEVER commit» | `.gitignore`, `backend/.env`, `backend/.tmp/`, `*/node_modules` | Утечка секретов/хешей; репозиторий неподъёмный; `.env` с `APP_KEYS` в истории. Видимость репозитория мне неизвестна |
| ISS-06 | **P1** | Весь бизнес-контент (тексты, цены, услуги, отзывы, курсы, FAQ, контакты, статистика) зашит в `index.html`; плюс его полная копия в `fallbackData` (`data.js`). Раздел «управляется через CMS» только по схеме | **[П]** `frontend/index.html` стр. 22–254; `data.js` стр. 4–199 | `frontend/index.html`, `modules/data.js` | Админка не управляет ни одним разделом сайта (см. матрицу, раздел 4) |
| ISS-07 | **P2** | `loadData()` читает данные в формате Strapi 4: `apiData.siteSettings?.attributes?.socialLinks…`, `apiData.homepage?.attributes?.sectionTitles`, `…attributes?.studioName/copyrightText`. В Strapi 5 ответ плоский (`data.socialLinks`), `attributes` нет → всегда fallback | **[П]** `data.js` стр. 270–290; ответ `GET /api/homepage` (плоский, поля на уровне `data`) | `modules/data.js:loadData` | Ссылки WhatsApp/Telegram, заголовки секций, название студии и копирайт никогда не берутся из CMS |
| ISS-08 | **P2** | «Тихий fallback»: при пустом ответе API (`length === 0`) или ошибке подставляется `fallbackData` целиком; при частичном ответе недостающие поля берутся по **индексу** (`fallbackData.services[i]?.image`) | **[П]** `data.js`: `transformServices/Portfolio/Gallery/Reviews/Training/Faqs`. Новая запись №4 получит картинку чужой услуги из fallback | `modules/data.js` | Скрывает сбои CMS и снятие с публикации; даёт неверные картинки у новых записей. Деградация без сигнала |
| ISS-09 | **P2** | Сортировка нарушена: галерея и курсы сортируются по позиции `id` в `fallbackData` (`findIndex`), игнорируя `sortOrder`; новые записи (`-1`) уходят в начало. Отзывы сортируются по дате, игнорируя `sortOrder`. CSS-класс раскладки галереи (`v2`/`h2`) берётся из fallback по индексу | **[П]** `data.js` `transformGallery`, `transformTraining`, `transformReviews` | `modules/data.js` | Порядок, заданный редактором, не соблюдается; сетка галереи ломается на новых фото |
| ISS-10 | **P2** | Переключатель «было/стало»: `initBeforeAfter` читает `data.pary[...]` — поля `pary` нет в данных `loadData()` (осталось от макета). Клик по вкладке → `TypeError`. Кроме того `renderPortfolio` показывает по **одной** работе на категорию (`uniqueWorks`): 5 работ в CMS → 3 вкладки (Губы, Веки, Брови), 2 работы не показываются. Подписи вкладок макета («Стрелки», «Серые брови»…) не равны `category` из CMS | **[П]** `beforeAfter.js` стр. 56–63; `renderPortfolio.js` стр. 25–27; БД: категории `Губы, Веки, Веки, Брови, Брови` | `beforeAfter.js`, `renderPortfolio.js` | Сломанный интерактив после подключения CMS; часть работ недоступна |
| ISS-11 | **P2** | `fetchWithRetry`: в ветке `AbortError` используется необъявленная переменная `label` → `ReferenceError`; ретрай при таймауте не работает, ошибка маскируется | **[П]** `api.js` стр. 59–61 | `modules/api.js` | Нестабильное поведение при медленном API |
| ISS-12 | **P2** | Контент CMS вставляется через `innerHTML` без экранирования во всех рендерерах (вопросы/ответы, имена, тексты отзывов, названия услуг, подписи). `richtext` в Strapi 5 — это Markdown, а сидированные значения — HTML (`<p>…</p>`); при ручном вводе в админке придёт Markdown/plain text | **[П]** код `render*.js`; **[В]** семантика `richtext` — по документации Strapi 5, подтверждается тестовой FAQ-записью без `<p>`: «яяя…» | `render*.js`, поля `richtext` (`faq.answer`, `service.description`, `training-course.description`, `homepage.masterDescription`) | Stored-XSS через редактора; разный формат у старых и новых записей |
| ISS-13 | **P2** | Hero/Master используют одно поле для разных смыслов: `transformHomepage` кладёт `homepage.masterDescription` (длинная био) в подпись под фото героя (`masterDesc` → `.podp`). Акценты форматирования макета (`<em>` в H1, `<b>` в lead) в CMS потеряны: `heroTitle`/`heroDescription` — plain string без разметки и без `&nbsp;` | **[П]** `data.js:transformHomepage`, `renderHero.js` стр. 24–27; значение `hero_title` в БД без `<em>` | `data.js`, `renderHero.js`, `homepage` | После подключения рендера дизайн героя изменится (потеря акцента, лишний длинный текст в подписи) |
| ISS-14 | **P2** | Поля CMS, которые frontend не использует вообще: `homepage.heroButtons`, `homepage.benefits` (мастер-список зашит в `fallbackData.master.benefits`), `homepage.seo`, `site-setting.seo`, `site-setting.logo`, `review.source`, `service.slug`, `training-course.description/duration/price/image`, `sectionTitles.galleryTitle`. «Курсы от 450 Br» зашито в HTML | **[П]** `data.js` transform-функции, `renderTraining.js` | `data.js`, `render*.js` | Редактор заполняет поля, которые ни на что не влияют |
| ISS-15 | **P2** | `renderHeader` подставляет в навигацию `sectionTitles.portfolioTitle` («Было / стало») вместо ссылки «Работы». `renderServices` строит ценовую полосу из первых 4 услуг (дубль «290 Br/290 Br»), тогда как в макете: «брови или губы / межресничка и стрелки / перекрытие / консультация» | **[П]** `renderHeader.js` стр. 13–18; `renderServices.js` стр. 35–40 vs `index.html` `.polosa` | `renderHeader.js`, `renderServices.js` | Подключение «как есть» изменит тексты навигации и ценовой полосы |
| ISS-16 | **P2** | Остатки мусора в БД: осиротевшие компоненты (`components_shared_hero_buttons` id 7–10, `components_shared_features` id 13–18), две строки `homepage_cmps` с `component_type = NULL` (id 28, 29), дубли связей медиа в `files_related_mph` (по две строки на поле `image`/`beforeImage`/`afterImage`) | **[П]** SQL по копии БД | БД | Риск сбоев Content Manager и неоднозначности при следующем сидировании. Влияние на UI — **[В]** |
| ISS-17 | **P2** | SEO не из CMS: `<title>`, `description`, OG, `robots=noindex`, JSON-LD (`BeautySalon`, `FAQPage`) зашиты в HTML; JSON-LD FAQ не совпадает с FAQ из CMS; `og:image` — абсолютная ссылка на `maltode.github.io`. Футер содержит черновую пометку «Черновик сайта, 29.11.2026…» (в CMS есть только `copyrightText`) | **[П]** `index.html` стр. 8–18, 247–252 | `index.html` | `seo`-компоненты в CMS не работают; рассинхрон структурированных данных |
| ISS-18 | **P2** | Нет изображений у курсов (`training_courses`: 0 связей медиа); `renderTraining` картинку и вовсе не рисует; у `shared.feature.icon` и `shared.seo.ogImage` связей нет | **[П]** `files_related_mph`: нет `training-course`, `shared.*` | `training-course`, `shared.feature`, `shared.seo` | Поля-призраки; «картинки не отображаются» для курсов |
| ISS-19 | **P3** | Права: у роли Public в БД **нет ни одного `api::*` права**; API открыт лишь потому, что кастомные роуты имеют `auth:false` и заменяют core-роутеры (доступны только GET, `/:id` принимает `documentId`, числовой `/services/1` → 404) | **[П]** `up_permissions` (13 строк, только `users-permissions.auth.*`); роуты; динамика: `GET /api/services/1` → 404, по `documentId` → 200; `POST /api/faqs` → 405 | `backend/src/api/*/routes/*.js` | Публичный доступ нельзя отозвать через Roles & Permissions. Не ломает сайт |
| ISS-20 | **P3** | Конфигурация Strapi: `package.json` `engines` = `>=18.17.0 <=20.x`, а Strapi 5.64.0 требует `>=22 <=26`; `strapi::cors` с неподдерживаемым `enabled`; `formidable.maxFileSize` 10 МБ против `upload.sizeLimit` (предупреждение), `sizeLimit` в `providerOptions` deprecated; нет `apiToken.salt`/`transfer.token.salt` в `admin.js` (предупреждения при старте); `preview` использует ключи `url`/`paths`, а Strapi 5 ожидает `preview.config.handler`; в схемах `options.sort` — не опция Strapi (игнорируется); CORS разрешает только `localhost` | **[П]** `package.json`, `node_modules/@strapi/strapi/package.json` (engines), лог запуска Strapi, `config/*.js`, `content-manager/dist/server/preview/controllers/preview.js` (использует user-defined handler) | `backend/package.json`, `backend/config/*.js`, `schema.json` | Предупреждения, возможная неработающая кнопка Preview, неверная подсказка по версии Node |
| ISS-21 | **P3** | Недостоверные внутренние отчёты и «зелёные» тесты на статике: `CONTENT_COVERAGE.md` помечает рендер как DONE; `EDIT_VIEW_FIX.md` — «ИСПРАВЛЕНО» (в снимке БД проблемы остались); `TEST_REPORT.md`: 261/370 (71 %), «All Sections Rendering 12/12» проходит потому, что HTML статичен, при этом Strapi Data Integration 2/12. `e2e/test-results` и сотни снапшотов закоммичены | **[П]** `docs/*`, `e2e/test-results/*` | `docs/`, `e2e/` | Ложное чувство готовности; шум в репозитории |
| ISS-22 | **P3** | Оверлей «Загрузка…» виден в HTML по умолчанию и скрывается только в `finally` после `loadData()`; при недоступном модуле JS остаётся навсегда. `getImageUrl` продублирована в `api.js` и `data.js`; URL медиа строится через `apiBaseUrl.replace('/api','')`; `<meta api-base-url>` жёстко `localhost:1337` | **[П]** `index.html` стр. 21, `app.js`, `data.js` стр. 311–318 | `index.html`, `app.js`, `api.js`, `data.js` | Контент закрыт оверлеем до 8 с при медленном API; хрупкая конфигурация |
| ISS-23 | **P3** | В `homepage`/`site-setting` и всех коллекциях значения `locale` разнородны (`'ru'` у сидированных, `NULL` у созданных в админке), хотя типы не локализованы | **[П]** SQL. Проверено по исходникам Strapi (`document-service/internationalization.js`): для нелокализованных типов фильтр по `locale` не применяется | БД | **Не причина** пропажи записей (гипотеза проверена и отклонена); только неаккуратность данных |

| ISS-24 | **P2** | Деструктивные тестовые хелперы: `DbHelper.resetDatabase()` (`e2e/tests/fixtures.ts:158–170`, вызывается из `empty-data.spec.ts:12`) и `e2e/scripts/reset-db.js` выполняют `DELETE FROM` по всем не-`strapi_` таблицам SQLite. Сейчас путь `../backend/.tmp/data.db` резолвится в несуществующий `e2e/backend/.tmp/data.db` (инертно), но достаточно «поправить путь» — и они сотрут весь контент CMS | **[П]** код; `node -e path.resolve(...)` → `e2e/backend/.tmp/data.db`, каталога `e2e/backend` нет | `e2e/tests/fixtures.ts`, `e2e/scripts/reset-db.js`, `e2e/tests/empty-data.spec.ts` | Риск потери данных при любой «починке» e2e |
| ISS-25 | **P2** | `npm run db:backup` / `db:restore` поддерживают только `pg_dump`/`mysqldump`; проект работает на SQLite → штатный бэкап SQLite-базы **не выполняется** | **[П]** `backend/scripts/backup-db.js:28,45`, `restore-db.js` (нет SQLite-ветки) | `backend/scripts/backup-db.js`, `restore-db.js` | Ложное ощущение, что бэкап есть. Этап 0 использует копирование файла |

**Гипотезы, проверенные и отклонённые** (чтобы не тратить на них время): конфликт схем и ошибки Content Manager-layout (конфигурации в `core_store` согласованы со схемами); права Public как причина отсутствия записей (API открыт, `auth:false`); `locale = NULL` как причина (см. ISS-23); drafts как причина «не видно на сайте» — запись, созданная и опубликованная в админке, **попадает** в `/api/faqs` (id 10).

---

# Раздел 4. Матрица покрытия сайта CMS

Источник секций — фактический `frontend/index.html`. «Полностью интегрирован» ни одной секции присвоить нельзя, т. к. ни один `render*` не вызывается (ISS-01).

| Раздел сайта | Источник данных на странице | Content Type | API Endpoint | Состояние интеграции | Что необходимо исправить |
|---|---|---|---|---|---|
| Header + навигация | HTML | `site-setting` (`studioName`, `socialLinks.telegramUrl`) | `GET /api/site-setting` | Не интегрирован | Вызвать `renderHeader`; не подменять «Работы» значением `portfolioTitle` (ISS-15); добавить `tagline`; ссылки читать из плоского ответа (ISS-07) |
| Hero (H1, lead, фото, подпись, CTA, факты) | HTML + `fallbackData.hero` | `homepage` (`heroTitle, heroDescription, heroImage, heroButtons, rating, masterName`) | `GET /api/homepage` | Не интегрирован | Подключить рендер; добавить поля акцента H1/lead, eyebrow, подпись мастера, `ratingCount` (ISS-13); использовать `heroButtons` |
| Ценовая полоса | HTML | нет (дублирует `service`) | — | Не интегрирован | Новый повторяемый компонент «ценовые акценты» (ISS-15) |
| Работы «было/стало» | HTML, `fallbackData.portfolio` | `portfolio-work` | `GET /api/portfolio-works` | Не интегрирован | Подключить; показывать все работы, а не по одной на категорию; убрать `data.pary`; поле подписи вкладки (ISS-10) |
| Услуги и цены | HTML, `fallbackData.services` | `service` | `GET /api/services` | Не интегрирован | Подключить; убрать индексный fallback картинок (ISS-08); сохранить вычисление калькулятора из `data-cena` |
| Калькулятор | HTML + `calculator.js` | `service.price` (источник цен) | — | Не интегрирован (логика — техническая, остаётся в коде) | Вызывать `initCalculator` **после** рендера услуг, чтобы он видел новые чекбоксы; ссылки WA/TG из CMS |
| Галерея | HTML, `fallbackData.gallery` | `gallery-image` | `GET /api/gallery-images` | Не интегрирован | Подключить; сортировка по `sortOrder`; поле раскладки (`v2`/`h2`) вместо индекса (ISS-09) |
| О мастере | HTML, `fallbackData.master` | `homepage` (`masterName, masterDescription, masterImage, masterQuote, benefits`) | `GET /api/homepage` | Не интегрирован | Подключить; список преимуществ брать из `benefits`; добавить роль мастера и автора цитаты |
| Отзывы + рейтинг | HTML, `fallbackData.reviews` | `review`, `homepage.rating` | `GET /api/reviews` | Не интегрирован | Подключить; блок «4,7 · 10 оценок» из CMS; дата «год» вместо ISO; сортировка по `sortOrder` |
| Обучение | HTML, `fallbackData.training` | `training-course` | `GET /api/training-courses` | Не интегрирован | Подключить; «Курсы от N Br» — вычислять из `price`; выбрать, показывать ли `image/description/duration` |
| Контакты | HTML, `fallbackData.contacts` | `site-setting` (`contact`, `socialLinks`) | `GET /api/site-setting` | Не интегрирован (+ частично сломан) | Связать `coordinates` (ISS-04); хэндлы `@…` не хардкодить; список «как добраться» (остановка, парковка, режим) — в CMS |
| FAQ | HTML + JSON-LD | `faq` | `GET /api/faqs` | Не интегрирован | Подключить; безопасный вывод ответа (ISS-12); генерировать JSON-LD из CMS (ISS-17) |
| Footer + нижняя CTA | HTML | `site-setting` (`studioName`, `copyrightText`, `socialLinks`) | `GET /api/site-setting` | Не интегрирован | Подключить; убрать черновую пометку из HTML/перенести в CMS |
| Метаданные и SEO | HTML | `homepage.seo`, `site-setting.seo` | `GET /api/homepage`, `/api/site-setting` | Не интегрирован | Применять `metaTitle/metaDescription/ogImage/noIndex` к `<head>` и JSON-LD |
| Загрузка/ошибки (оверлей) | HTML + `app.js` | — | — | Требует динамической проверки | Показывать оверлей только при реальной загрузке; не блокировать контент |
| Edit View в Strapi | — | все 8 типов | Content Manager API | Требует динамической проверки (браузер) | См. раздел 5 |

**Классификация.** Полностью управляемых через CMS разделов: **0**. Частично (схема есть, рендера нет): все 12 секций. Полностью статические по природе: интерфейс калькулятора, шторка «было/стало» (логика), анимации, адаптивность — остаются в коде.

## 4.1. Реестр hardcode: бизнес-контент и техническая логика

**Бизнес-контент (должен управляться из CMS):**

| Что зашито | Где | Рекомендуемое хранение |
|---|---|---|
| Все 6 услуг: название, цена, описание, картинка | `index.html`, `fallbackData.services` | `service` — **уже есть** |
| Все пары «до/после» и подписи | `index.html`, `fallbackData.portfolio` | `portfolio-work` — есть; добавить подпись вкладки |
| 5 фото галереи + `alt` + раскладка | `index.html`, `fallbackData.gallery` | `gallery-image` — есть; добавить `layout` (enum) |
| 4 отзыва | `index.html`, `fallbackData.reviews` | `review` — есть |
| 3 курса, программа | `index.html`, `fallbackData.training` | `training-course` — есть |
| 6 FAQ + JSON-LD | `index.html` | `faq` — есть; JSON-LD генерировать |
| Телефон, адрес, режим, соцсети, Яндекс.Карты | `index.html`, `fallbackData.contacts` | `site-setting.contact/socialLinks` — есть |
| H1 с акцентом, lead с выделением | `index.html` | `homepage` — **добавить** `heroTitleAccent`, `heroDescriptionHighlight` (аддитивно) |
| Eyebrow героя «Перманентный макияж в Лиде» | `index.html` | `homepage.heroEyebrow` — **добавить** |
| Подпись под фото героя («Мастер-инструктор по перманенту…») | `index.html` | `homepage.heroCaption` — **добавить** (сейчас ошибочно берётся `masterDescription`) |
| Рейтинг «4,7 · 10 оценок на Яндекс Картах» | `index.html` (×2), `fallbackData` | `homepage.rating` есть; **добавить** `ratingCount`, `ratingSource` |
| Ценовая полоса (4 акцента) | `index.html` | **новый** повторяемый компонент `shared.price-highlight` (`value`, `caption`) |
| Заголовки секций (H2) и подзаголовки (`.mut`), примечание к ценам | `index.html`, строки в `render*.js` | расширить `shared.section-titles` полями `*Heading`, `*Subtitle`; `servicesNote` |
| Роль мастера («мастер-инструктор»), автор цитаты | `fallbackData.master` | `homepage.masterRole`, `homepage.masterQuoteAuthor` — **добавить** |
| Список преимуществ мастера (6 пунктов) | `fallbackData.master.benefits` | `homepage.benefits` — **есть** (не используется) |
| «Как добраться»: остановка, парковка, режим с пометкой «по записи» | `index.html` | `site-setting.contact.directions` (повторяемый компонент) — **добавить** |
| Хэндлы `@katja_lami`, `@ekarerina_bogatko_pm` | `renderContacts.js` | вычислять из URL **или** поле `handle` |
| «Курсы от 450 Br» | `index.html` | вычислять из `training-course.price` (min) |
| Теглайн «Перманентный макияж · Лида» | `index.html`, `fallbackData.footer` | `site-setting.tagline` — **добавить** |
| `<title>`, description, OG, robots, JSON-LD | `index.html` | `homepage.seo` / `site-setting.seo` — **есть** |
| Черновая пометка в футере | `index.html` | убрать или поле `footerNote` |
| Шаблон текста заявки в калькуляторе | `calculator.js` | опционально `site-setting.requestMessageTemplate` (P3) |

**Техническая логика (остаётся в коде, в CMS не переносить):** CSS-классы и разметка, IntersectionObserver, перетаскивание шторки, расчёт суммы и формирование ссылки WhatsApp, копирование текста в буфер, адаптивность, aria-атрибуты, иконки SVG.

---

# Раздел 5. Отдельная диагностика Edit View

## 5.1. Подтверждённые причины

**(A) У сидированных документов нет draft-версии — [П] на уровне сервера.**
Strapi 5 хранит каждый документ с Draft & Publish двумя строками (draft и published с общим `document_id`). Edit View загружает версию `status=draft`. На копии БД:

| Документ | `status=draft` | `status=published` |
|---|---|---|
| homepage, site-setting | `data: {}`, `availableStatus: []` | полные данные |
| service, training-course, portfolio-work, faq (id 1–6) | `data: {}` | полные данные |
| **FAQ id 9/10 (создан в админке)** | **данные есть** (есть и draft, и published) | данные есть |

Структурное отличие проблемных записей от «здоровой» очевидно: у всех 31 сидированных есть единственная строка с `published_at IS NOT NULL`, у созданной вручную — пара. Причина — запись/«починка» через SQL и `db.query` вместо Document Service (ISS-03). Затронуты: все 8 типов, **все поля и компоненты** этих документов.

**Что не подтверждено:** как именно этот ответ рисуется в UI (пустая форма, «Not found» или белый экран). Это вопрос к браузеру (см. 5.3).

**(B) Обязательный `contact.coordinates` не связан — [П]** (ISS-04). Не даёт открыть Edit View пустым, но блокирует корректное сохранение/публикацию Site Settings.

## 5.2. Вероятные причины (не подтверждены динамически)

1. Две строки `homepage_cmps` с `component_type = NULL` (id 28, 29) рядом с корректными (id 30, 31) — дубли связей `sectionTitles`/`seo`. Содержимое `docs/fixes/EDIT_VIEW_FIX.md` называет это главной причиной, но эта версия **не объясняет** пустые формы у `service`, `faq`, `portfolio-work`, где NULL-строк нет. Рассматривать как вторичный фактор.
2. Дубли связей медиа в `files_related_mph` (ISS-16).
3. Осиротевшие компоненты (ISS-16) — на Edit View влияют маловероятно.

## 5.3. Вопросы, требующие диагностики в браузере (включены в промт этапа 1)

- Что показывает консоль браузера и вкладка Network при открытии `homepage` и `service/<documentId>`?
- Исчезает ли проблема после создания draft-версии (проверка на копии БД)?
- Остаётся ли пустой Edit View у записей **с** draft-парой? (ожидание: нет).
- Влияет ли на Edit View наличие `NULL component_type` (A/B-тест на копии).

## 5.4. Безопасный порядок исправления

1. Сделать бэкап БД и `public/uploads`; работать на копии.
2. Для каждого документа без draft-строки создать draft **штатным API Document Service** (клон published → draft), не SQL. Метод (`discardDraft` либо `update` без изменений) выбрать экспериментом на копии и закрепить проверкой `status=draft` ≠ `{}`.
3. Проверить Edit View (Playwright или вручную) на копии → только потом применять к основной БД, с подтверждением пользователя.
4. Отдельным этапом (не смешивая диагностику!) починить связь `coordinates`, `NULL component_type`, дубли связей медиа.
5. **Не удалять** «проблемные» записи и не пересоздавать типы. Запись FAQ id 9/10 (ваш тест) сохранить.

---

# Раздел 6. Рекомендуемая целевая архитектура

Стек не меняется: Strapi 5 + статический HTML/Vanilla JS. Принципы:

- **Единый API-клиент.** `api.js` — единственное место с `fetch`. Базовый URL из `<meta>` или конфига; один `request(path, params)` с таймаутом, одним ретраем и корректной обработкой `AbortError`. Явный `populate` для вложенных данных (`homepage`: `heroImage, masterImage, heroButtons, benefits.icon, sectionTitles, seo.ogImage`; `site-setting`: `logo, contact.coordinates, socialLinks, seo.ogImage`), а не `populate=*`.
- **Нормализатор формата Strapi 5.** Один модуль, принимающий плоский ответ (`data`, `documentId`, медиа `{url, formats}`), без гибридов `attributes || item`. `id` использовать только как React-key/DOM-key, для обращений — `documentId`.
- **Конфигурация.** `config.js`: API base URL, origin медиа, таймауты, fallback-изображения; никаких дублей `getImageUrl`.
- **Получение данных.** Параллельная независимая загрузка по секциям; отказ одной секции не блокирует остальные. Различать состояния: «ошибка/недоступно», «пусто», «есть данные».
- **Рендеринг.** `app.js` импортирует и вызывает `render*` для каждой секции в собственном `try/catch`, затем `initObserver / initBeforeAfter / initCalculator` (после рендера). Статический HTML остаётся **стартовым состоянием и fallback без JS** (сохраняет дизайн и SEO), но *не* дублируется в `fallbackData`. При ошибке сети — остаётся HTML; при «пусто» от CMS — секция скрывается или остаётся HTML по явному правилу, не по индексу.
- **Безопасность вывода.** Текст — через `textContent`/экранирование; `richtext` (Markdown) — через санитизируемый рендер (или перейти на plain/структурированные поля), единый хелпер.
- **Media.** Один хелпер `mediaUrl(media, size)` с выбором `formats` (small/medium) и fallback-картинкой; абсолютный origin из конфига.
- **Ошибки.** Единый логгер; оверлей загрузки — не блокирующий; ошибка секции логируется, секция остаётся статической.
- **Публикация.** Контент создаётся и правится только через админку/Document Service; **запрещены прямые SQL-правки** (скрипты помечаются как legacy). На сайт попадает только `published`; проверка в тестах: создать → опубликовать → увидеть → изменить → опубликовать → увидеть.
- **Права.** Публичное чтение — либо через Public-роль (core-роутеры), либо осознанно через `auth:false`; выбор фиксируется (ISS-19), по умолчанию — не трогать, пока сайт не стабилен.

---

# Раздел 7. Последовательность исправлений

| Этап | Задача | Приоритет | Зависимости | Ожидаемый результат | Проверка |
|---|---|---|---|---|---|
| 0 | Бэкап, копия БД, снимок API, baseline | — | — | Точка отката и эталон | Файлы бэкапа открываются; снимки API сохранены |
| 1 | Edit View: создать draft-версии через Document Service | P1 | 0 | Content Manager `status=draft` возвращает данные | CM API ≠ `{}`; Edit View открывается (Playwright/ручная) |
| 2 | Целостность данных: `coordinates`, NULL `component_type`, дубли медиа, карантин legacy-скриптов | P1 | 1 | Чистые связи, скрипты не опасны | SQL-проверки + API + повторное открытие Edit View |
| 3 | Конфиг Strapi (engines, cors, upload, preview, salts) | P3 | 0 | Нет предупреждений при старте | Лог старта; админка и API работают |
| 4 | Единый API-клиент и Strapi-5-нормализатор | P2 | 2 | Корректные данные в `siteData`, без fallback-подмен | Юнит-проверки на реальных ответах; консоль без ошибок |
| 5 | Подключить `render*`, исправить портфолио/сортировку/XSS | **P0** | 4 | Опубликованные записи появляются на сайте | e2e `strapi-data.spec.ts` проходит; визуально = baseline |
| 6 | CMS: аддитивные поля для зашитого бизнес-контента + наполнение | P2 | 2 (можно параллельно с 4) | Все нужные тексты редактируемы | Новые поля в CM; API отдаёт; Edit View цел |
| 7 | Frontend: вывод новых полей, ценовая полоса, контакты, hero | P2 | 5, 6 | Hardcode бизнес-контента убран из JS/HTML-замен | grep по hardcode; e2e |
| 8 | Media, SEO, JSON-LD из CMS | P2 | 5, 6 | `<head>`/JSON-LD управляются CMS | Проверка DOM `<head>`; изображения грузятся |
| 9 | Функциональные и регрессионные тесты, ключевой сценарий | P2 | 5–8 | Подтверждённая работоспособность | Playwright + ручной сценарий |
| 10 | Гигиена репозитория (опционально) | P1 если репо публичный | независим, не раньше 9 | `node_modules`/секреты вне git | `git ls-files` чист |
| 11 | Финальный аудит | — | 0–10 | Отчёт о полноте интеграции | Чек-лист раздела 9 |

**Почему такой порядок.**
(1) Этап 0 даёт откат до любых изменений. (2) Этапы 1–2 идут первыми, потому что они чинят *данные* и не зависят от frontend; без них нельзя доверять ни Edit View, ни проверке «запись → сайт». (3) Этап 3 безопасен и независим, но он не блокирует остальное, поэтому стоит после опасных операций с данными. (4) Этап 4 (клиент) предшествует 5 (рендер): иначе рендер будет опираться на `attributes`-формат и индексный fallback. (5) Этап 5 снимает P0 — после него сайт реально зависит от CMS. (6) Схемные расширения (6) отделены от frontend-вывода (7), чтобы откат схемы и откат кода не смешивались. (7) Тесты (9) — после всех функциональных изменений; финальный аудит (11) — read-only. (8) Опасные для БД этапы (1, 2, 6) требуют бэкапа и подтверждения; только-frontend этапы (4, 5, 7, 8) откатываются `git revert`.

---
