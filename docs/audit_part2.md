
# Раздел 8. Готовые промты для Kilo Code

**Как пользоваться.** Передавайте промты строго по порядку, каждый — в отдельном запуске Kilo Code. Не переходите к следующему, пока не выполнен «критерий перехода» предыдущего. Каждый промт самодостаточен: контекст повторён в начале.

**Общие правила для всех этапов (уже вшиты в промты):** сначала копия БД и порт 1399, основная БД `backend/.tmp/data.db` меняется только после бэкапа и подтверждения пользователя; прямые SQL-записи в БД запрещены, кроме явно разрешённых точечных операций с бэкапом; legacy-скрипты (`fix-all-data.js`, `fix-edit-view.js`, `clean-db.js`, `link-media-db.js`, `seed-all.js`) и тестовые `reset-db`/`resetDatabase` **не запускать**.

**Вопросы владельцу сайта (понадобятся по ходу; ответы вносите в соответствующий промт):**
1. Тестовая FAQ-запись «ннн…/яяя…» опубликована и попадёт на сайт после этапа 5 — снять с публикации в админке?
2. Черновую пометку в футере («Черновик сайта, 29.11.2026…») убрать с сайта?
3. `<meta name="robots" content="noindex">` сейчас стоит в HTML. Когда сайт готов к индексации — решение за вами (JS его никогда не снимает).
4. Нужны ли редактируемые заголовки секций (H2) и подзаголовки? (Промты этапов 6–7 исходят из «да».)
5. Репозиторий публичный? Если да — этап 10 обязателен, секреты из `.env` считать скомпрометированными.

---

## Этап 0. Бэкап, копия БД и фиксация исходного состояния

- **Цель:** создать точку отката и эталон поведения до любых изменений.
- **Зависимости:** нет.
- **Ожидаемый результат:** папка `_audit/` с бэкапом БД и uploads, контрольными суммами, копией БД для экспериментов, JSON-снимками API и отчётом `_audit/BASELINE.md`.
- **Критерий перехода:** бэкап восстанавливается (проверено на копии), снимки API сохранены, отчёт содержит счётчики БД.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 0. Бэкап, копия БД и фиксация исходного состояния
Предыдущие этапы: нет. Следующий этап (1) не начинать, пока не выполнены критерии готовности ниже.

## 1. Контекст
Проект: сайт студии перманентного макияжа «bogatko-lida». Монорепозиторий:
- backend/ — Strapi 5.64.0 (JavaScript), dev-БД SQLite backend/.tmp/data.db, i18n только ru, upload local (backend/public/uploads). Кастомные GET-роуты в backend/src/api/*/routes/*.js (auth:false).
- frontend/ — статический HTML + Vanilla JS ES-модули (frontend/index.html → frontend/assets/js/app.js, модули в frontend/assets/js/modules/). Запуск: npx serve frontend -l 3000. Базовый URL API в <meta name="api-base-url">.
- e2e/ — Playwright; docs/ — отчёты (недостоверны).
Content Types: Single — homepage, site-setting; Collection — service, portfolio-work, gallery-image, review, training-course, faq. Draft & Publish включён везде.
Аудит от 2026-12-01 выявил проблемы данных и интеграции. До их исправления нужна точка отката.

## 2. Цель
Получить воспроизводимую точку отката и эталон: бэкап БД и uploads, копию БД для экспериментов, JSON-снимки API и статистику состояния БД. Исходный код и основную БД не менять.

## 3. Исходная проблема (подтверждённые факты)
- npm run db:backup (backend/scripts/backup-db.js) поддерживает только pg_dump/mysqldump; для SQLite он НЕ работает — бэкап нужно делать копированием файла.
- Скрипты backend/scripts/fix-all-data.js, fix-edit-view.js, backend/clean-db.js, link-media-db.js, seed-all.js пишут в БД сырым SQL; e2e/scripts/reset-db.js и DbHelper.resetDatabase() (e2e/tests/fixtures.ts) выполняют DELETE FROM по всем контентным таблицам. Ничего из этого запускать нельзя.
- Снимок БД аудита: у 31 сидированного документа есть только published-строка, без draft; FAQ id 9/10 (documentId phemzto3jy4kz0z9tp3181r1) создан в админке и имеет пару draft+published; homepage_cmps содержит 2 строки с component_type NULL (id 28, 29); components_shared_contacts_cmps пуста; в files_related_mph есть дубли связей.

## 4. Область изменений
Разрешено ТОЛЬКО создавать новые файлы в каталоге _audit/ в корне репозитория (и один вспомогательный скрипт _audit/scripts/*.mjs). Запрещено изменять существующие файлы.

## 5. Пошаговый план
1. Прочитай backend/scripts/backup-db.js, backend/package.json, backend/config/database.js, backend/.env.example. Определи фактический клиент БД (SQLite) и путь файла. Сообщи расхождения с описанием выше.
2. Убедись, что Strapi и frontend сейчас остановлены (иначе SQLite-файл может быть записан в момент копирования). Если запущены — попроси пользователя остановить.
3. Создай _audit/backups/<UTC-timestamp>/ и скопируй туда: backend/.tmp/data.db, всю папку backend/public/uploads. Используй Node.js (fs.cpSync), а не shell-команды, чтобы работало на Windows. Посчитай SHA-256 каждого файла БД и запиши в _audit/backups/<timestamp>/SHA256.txt.
4. Создай _audit/work/data.copy.db — копию БД для экспериментов.
5. Запусти Strapi на копии: переменные окружения DATABASE_CLIENT=sqlite, DATABASE_FILENAME=<абсолютный путь к _audit/work/data.copy.db>, PORT=1399, HOST=127.0.0.1, STRAPI_TELEMETRY_DISABLED=true; команда: node node_modules/@strapi/strapi/bin/strapi.js start (из каталога backend). Не запускай develop-режим с автосборкой.
6. Сохрани в _audit/baseline/api/*.json ответы (HTTP-статус + тело) для 8 запросов в ТОЧНОСТИ с теми query-строками, что использует frontend/assets/js/modules/api.js (homepage?populate=*, site-setting?populate=*, services, portfolio-works, gallery-images, reviews, training-courses, faqs — с filters[isActive][$eq]=true, sort=sortOrder:asc, populate и pagination[pageSize]=50). Базовый URL: http://127.0.0.1:1399/api.
7. Прочитай копию БД в режиме только чтения (better-sqlite3 с readonly:true или sqlite3 -readonly) и запиши в _audit/BASELINE.md: (а) количество строк по каждой контентной таблице и количество draft/published строк (publishedAt null / не null) по document_id; (б) строки *_cmps с component_type IS NULL; (в) пустые *_cmps; (г) дубли в files_related_mph по (file_id, related_id, related_type, field); (д) осиротевшие строки в components_shared_* (не упомянутые ни в одной *_cmps); (е) число файлов в public/uploads и совпадение с таблицей files.
8. Останови Strapi. Проверь восстановимость: скопируй бэкап БД в _audit/work/restore-test.db, открой read-only и убедись, что число строк в таблицах совпадает с BASELINE.md.
9. Запиши в _audit/BASELINE.md версию Node, версию Strapi, git commit (git rev-parse HEAD), список ВСЕХ расхождений между этим промтом и реальным состоянием.

## 6. Ограничения
- Не изменять существующие файлы, схемы, конфиги, зависимости; не запускать миграции, сидирование, legacy-скрипты, e2e-тесты; не устанавливать пакеты.
- Не запускать Strapi на основной БД backend/.tmp/data.db.
- Не удалять ничего.
- Не вставлять в отчёт значения секретов из .env (только имена переменных).

## 7. Критерии готовности
- _audit/backups/<timestamp>/ содержит data.db, uploads/, SHA256.txt.
- _audit/work/data.copy.db существует; основная БД не изменена (SHA-256 совпадает с записанным).
- _audit/baseline/api/ содержит 8 JSON-файлов; код ответа каждого 200.
- _audit/BASELINE.md содержит пункты (а)–(е) и список расхождений.
- git status показывает только новый каталог _audit/.

## 8. Проверки
- Сравнить SHA-256 основной БД до и после этапа — совпадают.
- Открыть restore-test.db read-only и сверить счётчики.
- git status --short: только ?? _audit/.

## 9. Отчёт
Перечисли: созданные файлы и их размеры; SHA-256 БД; ключевые цифры из BASELINE.md; найденные расхождения с описанием проблемы; всё, что не удалось выполнить, и почему.
````

---

## Этап 1. Edit View: создание draft-версий у сидированных документов

- **Цель:** чтобы Content Manager в режиме `status=draft` возвращал данные для всех документов (устранить пустой Edit View).
- **Зависимости:** этап 0.
- **Ожидаемый результат:** у каждого из 31 сидированных документов есть draft-строка, идентичная published по содержимому; published не изменён; Edit View открывается с данными.
- **Критерий перехода:** CM API `?status=draft` ≠ `{}` для всех документов; Edit View подтверждён (Playwright или ручной проверкой пользователя) на копии, затем на основной БД.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 1. Edit View: создание draft-версий у сидированных документов
Предварительный этап: 0 (бэкап + _audit/BASELINE.md + _audit/work/data.copy.db). Если _audit/ отсутствует или SHA-256 основной БД не совпадает с записанным — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: backend/ — Strapi 5.64.0 (JavaScript), dev-БД SQLite backend/.tmp/data.db, i18n только ru; frontend/ — статический HTML + Vanilla JS; e2e/ — Playwright. Content Types: Single — homepage, site-setting; Collection — service, portfolio-work, gallery-image, review, training-course, faq. UID: api::homepage.homepage, api::site-setting.site-setting, api::service.service, api::portfolio-work.portfolio-work, api::gallery-image.gallery-image, api::review.review, api::training-course.training-course, api::faq.faq. Draft & Publish включён везде.

## 2. Цель
Устранить причину пустого Edit View: создать недостающие draft-версии документов штатным Document Service API Strapi 5, не изменяя published-версии и не трогая схемы.

## 3. Исходная проблема (подтверждено аудитом на копии БД)
- Strapi 5 хранит документ с Draft & Publish как две строки (draft: publishedAt IS NULL; published) с общим document_id. Admin Edit View загружает версию status=draft.
- У ВСЕХ сидированных документов есть только published-строка (homepage id 7; site_settings id 1; services 1–6; portfolio_works 1–5; gallery_images 1–5; reviews 1–4; training_courses 1–3; faqs 1–6). Для них GET /content-manager/single-types|collection-types/<uid>[/<documentId>]?status=draft возвращает data:{} и availableStatus:[]; ?status=published возвращает полные данные. GET /api/homepage?status=draft → 404.
- Контрпример: FAQ documentId phemzto3jy4kz0z9tp3181r1 (создан в админке, draft id 9 + published id 10) отдаёт данные в status=draft. Этот документ не трогать.
- Причина — запись данных скриптами (backend/scripts/fix-all-data.js, seed-all.js, fix-edit-view.js) сырым SQL/strapi.db.query в обход Document Service.
- Осложнение: shared.contact.coordinates (required) у site-setting не связан (components_shared_contacts_cmps пуста) — операции update/validate над site-setting могут падать на валидации. Это чинится на этапе 2.
- Визуальное проявление в UI (пустая форма / «Not found» / белый экран) ещё не подтверждено в браузере.

## 4. Область изменений
Разрешено: создать новый скрипт backend/scripts/maintenance/restore-drafts.js (CommonJS, использует createStrapi из @strapi/strapi и strapi.documents(uid)); создать файлы в _audit/stage1/ (логи, отчёт, скриншоты); при необходимости — новый e2e-файл e2e/tests/admin-edit-view.spec.ts ТОЛЬКО если Playwright-браузеры установлены. Запрещено менять существующие файлы.

## 5. Пошаговый план
1. Подними Strapi на КОПИИ (DATABASE_CLIENT=sqlite, DATABASE_FILENAME=<_audit/work/data.copy.db>, PORT=1399). Создай тестового админа только в копии: node node_modules/@strapi/strapi/bin/strapi.js admin:create-user --email audit@example.com --password <сгенерируй> --firstname Audit --lastname Bot (с теми же env-переменными). Пароль не коммить и не печатай в отчёт.
2. Диагностика ДО правок: войди как audit@example.com (POST /admin/login → token) и для каждого документа запроси CM API с ?status=draft и ?status=published. Сохрани результаты в _audit/stage1/before.json (ключи, не весь контент).
3. Если доступен браузер Playwright (npx playwright --version и установленные браузеры): открой в Admin UI Edit View homepage, site-setting, service, training-course, faq(id 1), портфолио, галерею, отзыв; запиши ошибки консоли, неуспешные сетевые запросы и скриншоты в _audit/stage1/ui-before/. Если браузеры недоступны — зафиксируй это и подготовь для пользователя пошаговую ручную проверку (список URL вида http://localhost:1399/admin/content-manager/...).
4. Проверь на ОДНОМ документе копии (например service documentId u227odxr8c5n2sq8lase0q24) два метода получения draft: (a) strapi.documents(uid).discardDraft({ documentId }); (b) strapi.documents(uid).update({ documentId, data: { <одно скалярное поле с тем же значением> } }). Для каждого проверь: появилась ли draft-строка (strapi.db.query(uid).findMany({ where: { documentId } })); не изменились ли publishedAt и содержимое published-строки; сохранились ли компоненты и медиа в draft (через CM API status=draft). Выбери метод, дающий корректную draft-строку и не затрагивающий published. Запиши выбор и обоснование в отчёт.
5. Реализуй backend/scripts/maintenance/restore-drafts.js: перебирает все 8 UID; для каждого document_id, у которого нет draft-строки (проверка через strapi.db.query, только чтение), вызывает выбранный метод. Требования: идемпотентность; режим --dry-run по умолчанию (только лог «что будет сделано»), запись только с флагом --apply; пропуск документов, у которых draft уже есть; подробный лог в _audit/stage1/restore-drafts.log; НИКАКИХ DELETE/UPDATE через raw SQL; код выхода ≠ 0 при любой ошибке. Если для site-setting метод падает на валидации обязательного contact.coordinates — не обходи это SQL-ом: пропусти документ, запиши причину и вынеси в отчёт как «отложено до этапа 2».
6. Запусти скрипт на копии: сначала --dry-run, затем --apply. Повторный запуск --apply должен ничего не менять.
7. Проверка после правок на копии: (а) CM API status=draft возвращает непустые данные для всех обработанных документов, поля и компоненты равны published; (б) status=published не изменился (сравни с before.json); (в) публичный REST (_audit/baseline/api/*.json) идентичен эталону с точностью до updatedAt; (г) Edit View в браузере открывается с данными (Playwright или ручная проверка) — скриншоты в _audit/stage1/ui-after/.
8. ОСТАНОВИСЬ и запроси подтверждение пользователя на применение к основной БД, приложив результаты шагов 6–7. Без явного «да» не продолжай.
9. После подтверждения: останови все процессы Strapi; сделай НОВЫЙ бэкап backend/.tmp/data.db в _audit/backups/<новый timestamp>/ (как на этапе 0, с SHA-256); запусти скрипт на основной БД (DATABASE_FILENAME по умолчанию) сначала --dry-run, затем --apply; повтори проверки шага 7 уже на основной БД (порт 1337 или 1399).

## 6. Ограничения
- Не менять схемы, компоненты, конфиги, зависимости; не запускать миграции и legacy-скрипты; не обновлять Strapi.
- Не удалять и не пересоздавать записи; не удалять «проблемные» документы; не трогать FAQ documentId phemzto3jy4kz0z9tp3181r1.
- Никаких raw SQL-записей. Чтение БД через strapi.db.query или read-only соединение допустимо.
- Не публиковать и не снимать с публикации документы. Не менять sortOrder/isActive и любые поля контента.
- Не изменять основную БД до явного подтверждения пользователя.

## 7. Критерии готовности
- Для всех документов (кроме отложенного site-setting, если применимо) существует draft-строка; число строк с publishedAt IS NULL равно числу документов.
- CM API ?status=draft возвращает непустой объект с теми же полями/компонентами, что status=published.
- Published-строки и публичный REST не изменились.
- Edit View открывается с данными (подтверждено Playwright-скриншотами или письменным подтверждением пользователя).
- Повторный запуск скрипта ничего не меняет.

## 8. Проверки
- SQL (read-only): SELECT document_id, SUM(published_at IS NULL) AS drafts, SUM(published_at IS NOT NULL) AS pubs FROM <table> GROUP BY document_id — для каждой таблицы drafts ≥ 1 и pubs = 1.
- Diff _audit/baseline/api/*.json и новых ответов (игнорируя updatedAt).
- Скриншоты Edit View до/после.
- Лог restore-drafts.log без ошибок.

## 9. Отчёт
Перечисли: выбранный метод и почему; список документов (uid + documentId), для которых создан draft; отложенные документы и причина; результаты проверок на копии и на основной БД; пути бэкапов и скриншотов; все замеченные побочные эффекты (например, изменение updatedAt); команду отката (восстановление backend/.tmp/data.db из бэкапа).
````

---

## Этап 2. Целостность данных: `coordinates`, NULL `component_type`, дубли медиа, карантин legacy-скриптов

- **Цель:** починить связи данных штатными средствами и обезопасить репозиторий от скриптов с raw SQL.
- **Зависимости:** этап 1 (включая отложенный site-setting).
- **Ожидаемый результат:** `contact.coordinates` связан и отдаётся API; нет `component_type IS NULL`; нет дублей media-связей; отчёт о сиротах; опасные скрипты защищены.
- **Критерий перехода:** SQL-проверки чисты, Edit View `site-setting` и `homepage` открывается и сохраняется, публичный REST совпадает с эталоном (кроме `contact.coordinates`).

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 2. Целостность данных CMS и карантин опасных скриптов
Предварительные этапы: 0 (бэкап, _audit/), 1 (draft-версии созданы; отчёт в _audit/stage1/). Если draft-версии отсутствуют у документов — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: backend/ — Strapi 5.64.0 (JavaScript), SQLite backend/.tmp/data.db; frontend/ — статический HTML + Vanilla JS; e2e/ — Playwright. Single Types: homepage (documentId nzzptbxokn1bc0p3wktyw0eh), site-setting (documentId aksf6fbdg9hb62u3854dpq4u). Компоненты shared.*: contact (→ вложенный coordinates, required), coordinates, social-links, seo, section-titles, hero-button, feature, program-item.

## 2. Цель
Привести связи компонентов и медиа в БД к корректному состоянию через Document Service (а не SQL), сообщить об осиротевших данных и защитить репозиторий от повторного запуска опасных скриптов.

## 3. Исходная проблема (подтверждено аудитом)
- ISS-04: shared.contact.coordinates обязателен, но components_shared_contacts_cmps пуста (0 строк); строка components_shared_coordinates (id 1, lat 53.892285, lng 25.294299) осиротела. GET /api/site-setting?populate[contact][populate]=coordinates → "coordinates": null.
- ISS-16: в homepage_cmps есть строки с component_type = NULL (id 28 field sectionTitles, id 29 field seo) рядом с корректными (id 30, 31, shared.section-titles / shared.seo); осиротевшие components_shared_hero_buttons (id 7–10; 7 и 8 содержат мусор label '9999999998', url ',,,,,') и components_shared_features (id 13–18; привязаны 19–24); дубли в files_related_mph (по две строки на поле image / beforeImage / afterImage у service и portfolio-work).
- ISS-03: скрипты backend/scripts/fix-all-data.js (стр. 16–249: DELETE FROM homepage, INSERT в *_cmps и files_related_mph; стр. 249 удаляет FAQ по маске '%нннннн%' — это тестовая запись пользователя), fix-edit-view.js, backend/clean-db.js, backend/scripts/link-media-db.js, seed-all.js пишут в БД сырым SQL.
- ISS-24: e2e/scripts/reset-db.js и DbHelper.resetDatabase() (e2e/tests/fixtures.ts:158) делают DELETE FROM по всем контентным таблицам (сейчас путь неверный, поэтому инертны).

## 4. Область изменений
Разрешено: новый скрипт backend/scripts/maintenance/fix-component-links.js; новые файлы в _audit/stage2/; правка ТОЛЬКО указанных legacy-файлов для добавления защитного guard в начало: backend/scripts/fix-all-data.js, backend/scripts/fix-edit-view.js, backend/clean-db.js, backend/scripts/link-media-db.js, backend/scripts/seed-all.js, e2e/scripts/reset-db.js, и метод resetDatabase в e2e/tests/fixtures.ts; новый файл backend/scripts/LEGACY_README.md.

## 5. Пошаговый план
1. Подними Strapi на КОПИИ БД (_audit/work/data.copy.db с применённым этапом 1 — если копия отстала, создай новую копию из текущей основной БД после этапа 1; порт 1399). Повтори SQL-диагностику из _audit/BASELINE.md пункты (б)–(д) и сравни; сообщи расхождения.
2. coordinates: через Document Service выполни strapi.documents('api::site-setting.site-setting').update({ documentId, data: { contact: { <ВСЕ текущие поля contact без изменений: phone, address, openingHours, yandexMapsUrl, email>, coordinates: { lat: 53.892285, lng: 25.294299 } } } }), затем publish. Значения contact бери из текущего API/БД, не из этого текста. Проверь: components_shared_contacts_cmps содержит 1 строку; GET /api/site-setting?populate[contact][populate]=coordinates возвращает lat/lng; прочие поля site-setting (socialLinks, logo, seo, studioName, copyrightText) не изменились; draft и published согласованы.
3. NULL component_type: сначала пересохрани homepage через Document Service (update с теми же значениями sectionTitles и seo, затем publish) и проверь, остались ли строки homepage_cmps с component_type IS NULL. Если остались и являются точными дублями валидных строк (тот же entity_id, cmp_id, field) — подготовь точечный план удаления «DELETE FROM homepage_cmps WHERE id IN (...) AND component_type IS NULL». Этот SQL разрешено выполнить ТОЛЬКО после: нового бэкапа, показа пользователю списка строк и его явного подтверждения.
4. Дубли медиа-связей: выведи полный список дублей files_related_mph (file_id, related_id, related_type, field, order). Проверь, влияют ли они на CM API и публичный REST (ответ должен содержать по одному файлу на поле). Предложи вариант очистки (оставить min(id) в каждой группе). Применять только после бэкапа и явного подтверждения; если влияния нет — не применять и описать как «известный долг».
5. Сироты: составь отчёт (_audit/stage2/orphans.md) по осиротевшим строкам components_shared_* и по files, не связанным ни с одной сущностью. НИЧЕГО не удаляй.
6. Карантин скриптов: в начало каждого файла из раздела 4 (legacy-скрипты) добавь guard: если process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1' — вывести сообщение «Скрипт пишет в БД в обход Strapi Document Service и может удалить контент. См. backend/scripts/LEGACY_README.md» и завершить процесс с кодом 1. Для e2e/tests/fixtures.ts метод resetDatabase — аналогичный guard (бросать Error, если ALLOW_LEGACY_DB_SCRIPTS !== '1'). Остальной код файлов не менять. Создай backend/scripts/LEGACY_README.md: список скриптов, чем опасны (ссылки на строки), безопасная альтернатива (Document Service API и скрипты из backend/scripts/maintenance/).
7. Проверки на копии: (а) SQL: components_shared_contacts_cmps — 1 строка; нет строк *_cmps с component_type IS NULL (или оставшиеся перечислены с причиной); (б) CM API status=draft и status=published для homepage и site-setting возвращают данные и coordinates; (в) Edit View homepage и site-setting открывается; сохрани без изменений и убедись, что ошибок валидации нет (Playwright или ручная проверка); (г) публичный REST совпадает с _audit/baseline/api/*.json, кроме contact.coordinates (ожидаемое изменение) и updatedAt.
8. ОСТАНОВИСЬ, запроси подтверждение пользователя, затем примени шаги 2–3 к основной БД (после нового бэкапа и SHA-256; Strapi остановлен перед бэкапом). Повтори проверки.

## 6. Ограничения
- Не менять схемы, зависимости, конфиг Strapi; не запускать миграции; не обновлять Strapi.
- Не удалять сирот, мусорные компоненты и тестовую FAQ; не удалять файлы из uploads.
- Raw SQL-запись разрешена только в пунктах 3–4, после бэкапа и явного подтверждения пользователя, строго по перечисленным id.
- Не запускать legacy-скрипты и e2e-тесты, не включать ALLOW_LEGACY_DB_SCRIPTS.
- Правки legacy-файлов — только guard в начале файла, без изменения логики.

## 7. Критерии готовности
- contact.coordinates связан и отдаётся API; Edit View site-setting сохраняется без ошибок валидации.
- Нет строк *_cmps с component_type IS NULL либо они перечислены и объяснены.
- Публичный REST совпадает с эталоном, кроме coordinates.
- Все опасные скрипты завершаются с кодом 1 без ALLOW_LEGACY_DB_SCRIPTS=1; LEGACY_README.md создан.
- Отчёты orphans.md и список дублей media приложены.

## 8. Проверки
SQL-запросы из шага 7; сравнение JSON-снимков; запуск «node backend/scripts/fix-all-data.js» должен вывести предупреждение и завершиться кодом 1 (запуск безопасен благодаря guard — выполняй ТОЛЬКО после того, как убедился, что guard стоит в первой строке файла); скриншоты Edit View.

## 9. Отчёт
Перечисли: изменённые файлы (с диффом guard-ов); выполненные операции в БД (какие документы обновлены); результаты SQL-проверок до/после; список сирот и дублей; что осталось «долгом»; пути бэкапов; команду отката.
````

---

## Этап 3. Конфигурация Strapi

- **Цель:** убрать предупреждения и несоответствия конфигурации; не менять схемы и данные.
- **Зависимости:** этап 0 (желательно после 2).
- **Ожидаемый результат:** чистый старт Strapi без предупреждений о cors/upload/salts; корректный `engines`; валидный `preview`.
- **Критерий перехода:** старт без предупреждений из списка, админка и API работают, снимки API неизменны.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 3. Конфигурация Strapi (только config и package.json)
Предварительные этапы: 0 (бэкап и эталонные снимки API в _audit/baseline/api/). Желательно после этапов 1–2.

## 1. Контекст
Проект «bogatko-lida»: backend/ — Strapi 5.64.0 (JavaScript, конфиги в backend/config/*.js в формате ESM «export default»), SQLite. Frontend обращается к REST API http://localhost:1337/api с origin http://localhost:3000.

## 2. Цель
Устранить подтверждённые проблемы конфигурации Strapi без изменения схем, данных, маршрутов и прав.

## 3. Исходная проблема (подтверждено запуском на копии и чтением исходников)
- backend/package.json: "engines": { "node": ">=18.17.0 <=20.x.x" }, а @strapi/strapi 5.64.0 требует node >=22.0.0 <=26.x.x.
- backend/config/middlewares.js: strapi::cors передан enabled: true — Strapi пишет «strapi::cors middleware no longer supports the enabled option». Допустимые origin заданы жёстко (localhost:3000, 5173, 127.0.0.1:3000).
- Лог старта: upload.config.sizeLimit 1 GB против formidable.maxFileSize 10 MB (strapi::body); sizeLimit в providerOptions (backend/config/plugins.js) deprecated — переносится в upload.config.
- Лог старта: «Missing transfer.token.salt» и предупреждение об API_TOKEN_SALT: backend/config/admin.js не задаёт apiToken.salt и transfer.token.salt (в .env есть API_TOKEN_SALT и TRANSFER_TOKEN_SALT).
- backend/config/admin.js: preview: { enabled: true, url, paths: {...} } — в Strapi 5 ожидается preview.config.handler (контроллер @strapi/content-manager preview использует user-defined handler); ключи url/paths не поддерживаются. Frontend — одна страница без детальных страниц /services/:slug и т. п.
- backend/config/server.js дублирует admin.* (admin.path/auth/serveAdminPanel/favicon внутри server) и admin.js.

## 4. Область изменений
Разрешено: backend/package.json (ТОЛЬКО поле engines), backend/config/middlewares.js, backend/config/plugins.js, backend/config/admin.js, backend/config/server.js (только удаление дублей, не меняющих поведение), backend/.env.example (добавление отсутствующих имён переменных без значений-секретов). Запрещено: схемы (schema.json), src/api/**, зависимости, lock-файлы.

## 5. Пошаговый план
1. Запусти Strapi на копии БД (_audit/work/data.copy.db, PORT=1399) и сохрани полный лог старта в _audit/stage3/startup-before.log. Перечисли предупреждения.
2. engines: node >=22.0.0 <=26.x.x (значения взять из node_modules/@strapi/strapi/package.json), npm оставить как есть. Не менять dependencies.
3. CORS: убери enabled; origin формируй из переменных окружения (FRONTEND_URL и необязательный список CORS_ORIGINS через запятую) с текущими localhost-значениями как значением по умолчанию; сохрани methods/headers/keepHeaderOnError.
4. Upload: перенеси sizeLimit из providerOptions в config верхнего уровня плагина upload; установи значение 10 * 1024 * 1024 (согласно formidable.maxFileSize); allowedMimeTypes и breakpoints не менять.
5. admin.js: добавь apiToken: { salt: env('API_TOKEN_SALT') }, transfer: { token: { salt: env('TRANSFER_TOKEN_SALT') } } в соответствии с форматом Strapi 5.64 (сверься с документацией/типами в node_modules/@strapi/admin). Не печатай значения секретов.
6. preview: реализуй поддерживаемый формат Strapi 5 — preview: { enabled: true, config: { allowedOrigins: [<FRONTEND_URL>], async handler(uid, { documentId, locale, status }) { ... } } }; handler возвращает `${FRONTEND_URL}/` для api::homepage.homepage и api::site-setting.site-setting и undefined для остальных типов (на сайте нет детальных страниц). Сверь сигнатуру с node_modules/@strapi/content-manager/dist/server/preview/. Если корректная структура не подтверждается исходниками — отключи preview (enabled: false) и сообщи об этом.
7. server.js: удали только блок admin.*, дублирующий admin.js, если Strapi (проверь по лог-старту) читает эти значения из admin.js; если есть сомнение — оставь как есть и опиши.
8. Запусти Strapi на копии снова, сохрани _audit/stage3/startup-after.log; сравни предупреждения.
9. Проверь, что админка открывается (http://127.0.0.1:1399/admin отвечает 200), API работает, снимки API идентичны _audit/baseline/api/*.json (кроме updatedAt).

## 6. Ограничения
- Не менять схемы, роуты (src/api/**/routes), политики прав, зависимости и lock-файлы; не обновлять Strapi.
- Не менять значения секретов в .env, не печатать их; .env не коммитить в отчёт.
- Не запускать на основной БД до подтверждения пользователя; не запускать миграции и legacy-скрипты.
- Не менять поведение CORS для разрешённых сейчас origin.

## 7. Критерии готовности
- В логе старта нет предупреждений: cors enabled, upload sizeLimit/formidable, transfer.token.salt/API_TOKEN_SALT.
- engines соответствует требованиям Strapi 5.64.0.
- preview либо валидно настроен, либо явно отключён.
- Админка и все 8 API-эндпоинтов работают; снимки API без изменений.

## 8. Проверки
Сравнение startup-before/after.log; HTTP 200 для /admin и 8 эндпоинтов; CORS-проверка запросом с заголовком Origin: http://localhost:3000 (в ответе Access-Control-Allow-Origin совпадает); diff JSON-снимков.

## 9. Отчёт
Перечисли изменённые файлы с кратким diff; оставшиеся предупреждения и почему; решение по preview; рекомендации (например, вопрос прав Public vs auth:false — не менялось).
````

---

## Этап 4. Единый API-клиент и нормализатор формата Strapi 5 (frontend)

- **Цель:** корректное получение и нормализация данных; убрать подмены fallback и дубли.
- **Зависимости:** этапы 0, 2.
- **Ожидаемый результат:** `siteData` заполняется корректно из плоского ответа Strapi 5 с явным статусом каждой секции (`ok/empty/error`).
- **Критерий перехода:** модульные тесты на реальных снимках API проходят; поведение страницы не изменено.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 4. Единый API-клиент и нормализатор формата Strapi 5
Предварительные этапы: 0 (эталонные снимки API в _audit/baseline/api/), 2 (contact.coordinates связан). Работа только во frontend; Strapi и БД не трогать.

## 1. Контекст
Проект «bogatko-lida»: frontend/ — статический HTML + Vanilla JS ES-модули без сборки; точка входа frontend/index.html → frontend/assets/js/app.js. API: Strapi 5.64.0, http://localhost:1337/api (адрес читается из <meta name="api-base-url">). Ответ Strapi 5 плоский: data.<поле>, у записей есть id и documentId, у медиа — {url, formats:{thumbnail,small,medium,...}}; обёртки attributes НЕТ.

## 2. Цель
Сделать слой получения данных корректным и предсказуемым: единый клиент, нормализатор Strapi 5, явный populate, явные статусы источников, без индексных подмен данными fallback и без дублей.

## 3. Исходная проблема (подтверждено аудитом)
- frontend/assets/js/modules/data.js: loadData() читает формат Strapi 4: apiData.siteSettings?.attributes?.socialLinks?.whatsappUrl / telegramUrl, apiData.homepage?.attributes?.sectionTitles, ...attributes?.studioName / copyrightText → всегда fallback (ISS-07).
- data.js transformServices/Portfolio/Gallery/Reviews/Training/Faqs возвращают fallbackData целиком при пустом ответе и подставляют недостающие поля по индексу (fallbackData.services[i]?.image) (ISS-08); сортируют галерею и курсы по позиции id в fallbackData, отзывы — по дате вместо sortOrder (ISS-09).
- frontend/assets/js/modules/api.js, fetchWithRetry: в ветке AbortError используется необъявленная переменная label → ReferenceError (стр. ~59–61); поверх запроса дополнительно висит withTimeout (двойной таймаут) (ISS-11).
- getImageUrl продублирована в api.js и data.js; URL медиа строится через config.apiBaseUrl.replace('/api','') (ISS-22).
- getHomepage/getSiteSettings используют populate=*, который заполняет только первый уровень: вложенные contact.coordinates, benefits[].icon, seo.ogImage не гарантированы (ISS-13/ISS-18; для вложенных media/компонентов нужен явный populate).
- Модули render*.js не вызываются (это этап 5). app.js использует из data только data.wa/data.tg (initCalculator) и data.pary (initBeforeAfter; поля pary нет — это этап 5).
- Эталонные ответы: _audit/baseline/api/*.json.

## 4. Область изменений
Разрешено: frontend/assets/js/modules/api.js, config.js, data.js; новый frontend/assets/js/modules/strapi.js (нормализация/медиа-хелперы); новые модульные тесты frontend/tests/*.test.mjs (запуск через node --test, без новых зависимостей). Запрещено: index.html, render*.js, app.js (кроме импорта, если он необходим для сохранения работоспособности), CSS, backend.

## 5. Пошаговый план
1. Изучи api.js, data.js, config.js, app.js и эталонные снимки API; сообщи расхождения с описанием.
2. Создай strapi.js: (а) mediaUrl(media, preferredFormat?) — принимает объект медиа Strapi 5, возвращает абсолютный URL; origin берётся через new URL(config.apiBaseUrl).origin; абсолютные http(s)-URL не трогает; возвращает null при отсутствии; (б) normalizeEntry(entry) — плоская запись без обёрток, сохраняет id и documentId; (в) normalizeList(response) — массив записей из {data:[...]}; (г) без обработки поля attributes вообще.
3. api.js: один request(path, params) с AbortController-таймаутом (config.requestTimeout), одним ретраем, корректным сообщением таймаута (без label); удали withTimeout-обёртку над fetchWithRetry. Явный populate: homepage — populate[heroImage]=true, populate[masterImage]=true, populate[heroButtons]=true, populate[benefits][populate]=icon, populate[sectionTitles]=true, populate[seo][populate]=ogImage; site-setting — populate[logo]=true, populate[contact][populate]=coordinates, populate[socialLinks]=true, populate[seo][populate]=ogImage. Остальные запросы оставь прежними (filters/sort/pagination). Пагинацию 50 оставь.
4. loadAllData() верни по каждому источнику объект { status: 'ok' | 'empty' | 'error', data, error }: error — сеть/HTTP/таймаут, empty — успешный ответ без записей/с null, ok — есть данные. Один сбой не должен влиять на другие.
5. data.js: удали все чтения attributes; transform-функции принимают плоские записи и возвращают нормализованные объекты, НЕ подставляя данные по индексу и НЕ возвращая fallbackData при пустом ответе. Порядок элементов — как вернул сервер (sort=sortOrder:asc), никаких клиентских пересортировок по fallback. Сохрани в результате loadData(): статус каждой секции, нормализованные данные и поля wa/tg/siteSettings. Если из CMS пришло пустое значение для wa/tg — оставь поле пустым (подстановка значений из HTML — этап 5). Секцию fallbackData с бизнес-текстами пока НЕ удаляй, но пометь комментарием «deprecated, будет удалён после этапа 7» и не используй её в transform-функциях.
6. Удали дубль getImageUrl из data.js, оставив единственную реализацию в strapi.js; обеспечь реэкспорт в api.js для обратной совместимости.
7. Добавь тесты (node --test) frontend/tests/strapi.test.mjs и api-normalize.test.mjs на реальных ответах из _audit/baseline/api/*.json: mediaUrl для относительных/абсолютных URL; нормализация homepage/site-setting/списков; статусы ok/empty/error (мок fetch); отсутствие обращения к attributes; таймаут не вызывает ReferenceError.
8. Проверь вручную на копии БД (Strapi :1399, frontend :3000 с api-base-url, переопределённым через query-параметр или временную копию HTML в _audit — не меняя frontend/index.html): window.siteData содержит ожидаемые поля, консоль без ошибок, страница выглядит как раньше (render не подключён).

## 6. Ограничения
- Не менять index.html, CSS, render*.js, backend, схемы, зависимости; не добавлять npm-пакеты.
- Не менять внешний вид и поведение страницы.
- Не удалять fallbackData из репозитория (удаление — этап 7).
- Не обращаться к Strapi на основной БД в тестах — только моки и снимки из _audit.

## 7. Критерии готовности
- В frontend/ нет обращений к .attributes; нет второй реализации getImageUrl.
- fetchWithRetry/request не содержит необъявленных переменных; таймаут корректно сообщается.
- loadAllData возвращает статусы ok/empty/error для каждого источника; сбой одного не влияет на другие.
- transform-функции не используют индексы fallback и не пересортировывают данные.
- node --test frontend/tests проходит.

## 8. Проверки
node --test frontend/tests; grep -rn "attributes" frontend/assets/js (0 совпадений); grep -rn "getImageUrl" (одно определение); ручной прогон страницы с включёнными DevTools (ошибок в консоли нет); имитация недоступного API (остановить Strapi) — страница остаётся статической, в siteData статус error у всех источников.

## 9. Отчёт
Список изменённых/созданных файлов; публичный контракт loadData() (структура возвращаемого объекта) — чтобы его использовал этап 5; результаты тестов; найденные несоответствия.
````

---

## Этап 5. Подключение рендера и исправление отображения (снимает P0)

- **Цель:** чтобы опубликованные записи реально появлялись на сайте, без потери дизайна.
- **Зависимости:** этап 4.
- **Ожидаемый результат:** `app.js` вызывает рендереры по секциям, изолированно; портфолио/сортировка/безопасный вывод исправлены; статический HTML остаётся fallback.
- **Критерий перехода:** `strapi-data.spec.ts` проходит, визуально страница совпадает с эталоном, ошибка одной секции не ломает остальные.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 5. Подключение render-модулей и исправление отображения данных CMS
Предварительные этапы: 0, 2, 4 (контракт loadData(): статусы ok/empty/error по секциям, плоские нормализованные данные). Если контракт loadData() не соответствует этапу 4 — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: frontend/ — статический HTML + Vanilla JS ES-модули; точка входа frontend/index.html → frontend/assets/js/app.js. Секции (селекторы в render*.js): header.shapka, section.geroj, .polosa, section#raboty (шторка #shtorka, вкладки .vkl), section#ceny (.zony, калькулятор #itog/#spisok/#wa/#tg), галерея (section .galereya), section#master, section#otzyvy, section#obuchenie (.kursy), section#kontakty (.ob.gde, .svyaz), section#voprosy (.voprosy), footer.podval и .niz .btn. Backend — Strapi 5.64.0, REST http://localhost:1337/api.

## 2. Цель
Подключить рендеринг данных CMS к DOM так, чтобы опубликованные записи и их изменения появлялись на сайте, дизайн не менялся, а сбой одной секции не влиял на остальные. Устранить ошибки отображения, найденные аудитом.

## 3. Исходная проблема (подтверждено аудитом)
- ISS-01 (P0): frontend/assets/js/app.js вызывает loadData(), сохраняет результат в window.siteData и запускает только initObserver/initBeforeAfter/initCalculator. Ни один из модулей renderHero, renderServices, renderPortfolio, renderGallery, renderMaster, renderReviews, renderTraining, renderFAQ, renderContacts, renderFooter, renderHeader не импортируется. e2e/tests/strapi-data.spec.ts: 9 из 9 сценариев «render ... from Strapi» падают (0 элементов).
- ISS-10: frontend/assets/js/modules/beforeAfter.js читает data.pary[+b.dataset.i] (поля pary нет; осталось от исходного макета, где пары лежали в <script id="dannye"> — в текущем index.html его нет) → TypeError при клике на вкладку. renderPortfolio.js строит вкладки по уникальным категориям (uniqueWorks) — работы с одинаковой category скрыты (в CMS 5 работ: Губы, Веки, Веки, Брови, Брови → видно 3). В текущем HTML вкладки: Губы, Стрелки, Старая стрелка, Серые брови, Брови (data-i 0–4).
- ISS-15: renderHeader.js подменяет навигацию (подставляет sectionTitles.portfolioTitle = «Было / стало» вместо «Работы»); renderServices.js перестраивает .polosa из первых 4 услуг (в макете: 290 Br брови или губы / от 190 Br межресничка и стрелки / от 260 Br перекрытие старого татуажа / 0 Br консультация и эскиз).
- ISS-13: renderHero.js выводит hero.title через innerHTML без <em> и &nbsp; (в CMS heroTitle/heroDescription — простые строки без разметки, в макете H1 содержит <em>не нужно рисовать</em>, lead — <b>…</b>); подпись под фото берёт длинную masterDescription.
- ISS-12: все render*.js вставляют значения CMS через innerHTML без экранирования; поля richtext (faq.answer, service.description, training-course.description, homepage.masterDescription) в Strapi 5 — Markdown, сидированные значения — HTML (<p>…</p>).
- ISS-09: сортировка по fallbackData убрана на этапе 4; renderGallery берёт CSS-класс раскладки из fallback (item.className) — у записей CMS его нет (поле layout появится на этапе 6).
- ISS-22: оверлей #loading-overlay виден по умолчанию (inline display:flex) и скрывается только в finally после loadData().
- В БД есть тестовая FAQ «ннннннннннннннннн / яяя…» (documentId phemzto3jy4kz0z9tp3181r1), она опубликована и будет показана на сайте — НЕ удалять, сообщить пользователю.

## 4. Область изменений
Разрешено: frontend/assets/js/app.js; frontend/assets/js/modules/render*.js; beforeAfter.js; calculator.js (только порядок инициализации/источник ссылок); observer.js; новый frontend/assets/js/modules/safe.js (экранирование, санитайзер, форматирование); frontend/index.html — ТОЛЬКО: (а) добавить data-before/data-after/data-caption на 5 кнопок вкладок .vkl, (б) убрать inline display:flex у #loading-overlay. Запрещено: CSS, изображения, backend, схемы, этапные тесты (кроме явно указанных).

## 5. Пошаговый план
1. Изучи app.js, render*.js, beforeAfter.js, calculator.js, index.html и результаты этапа 4. Зафиксируй baseline: скриншоты страницы и текстовое содержимое секций (используй существующие e2e/tests/baseline и visual-regression либо собственный скрипт Playwright), чтобы потом доказать отсутствие регрессии.
2. safe.js: esc(text) — экранирование HTML; inline(text) — после esc превращает [[текст]] в <em>текст</em> и **текст** в <b>текст</b> (документируемая конвенция для редакторов, пригодится на этапах 6–7); rich(value) — для richtext: если значение начинается с HTML-тега → прогнать через DOMParser-санитайзер с allowlist (p, br, b, strong, em, i, ul, ol, li, a[href только http/https/tel/mailto, rel=noopener]); иначе обработать как минимальный Markdown (абзацы по пустой строке, **жирный**, *курсив*, ссылки) и санитизировать; НИКАКИХ новых npm-зависимостей.
3. Вкладки «было/стало»: добавь в index.html на каждую из 5 кнопок data-before="assets/images/…-do.webp", data-after="assets/images/…-posle.webp", data-caption="…" (значения бери из текущего HTML: src картинок и текст ba-podp/alt для каждой пары — в соответствии с порядком вкладок и данными fallbackData.portfolio). Перепиши initBeforeAfter так, чтобы он работал по единому списку пар works[]: берёт данные CMS (data.portfolio со статусом ok) или, иначе, собирает список из data-атрибутов статических кнопок. Уберите дублирующий обработчик кликов из renderPortfolio.js — должна остаться ОДНА реализация. renderPortfolio строит по одной вкладке на КАЖДУЮ работу (не по категории); подпись вкладки = category, если она уникальна среди работ, иначе title; после рендера вкладок вызывается инициализация шторки.
4. app.js: после loadData() вызывай рендереры отдельно по секциям, каждый в своём try/catch через хелпер safe(name, fn): сбой логируется (console.error с именем секции), остальные продолжают. Рендерер вызывается только если статус источника 'ok'; при 'empty' или 'error' DOM секции НЕ трогается (остаётся статический HTML). Порядок: рендереры → initObserver (после перерисовки .rv-элементов) → initBeforeAfter → initCalculator (после renderServices, чтобы калькулятор видел новые чекбоксы .zona input).
5. Правила рендера (дизайн сохраняется): поле CMS заменяет содержимое DOM только если не приводит к потере форматирования/смысла. В рамках этого этапа: НЕ переписывай H1/lead/подпись героя и ценовую полосу .polosa (их источники появятся на этапах 6–7), НЕ подменяй навигацию в renderHeader (оставь только логотип studioName и ссылку CTA из socialLinks.telegramUrl), НЕ перезаписывай h2/подзаголовки секций строками, зашитыми в JS. Заголовок-«надпись» (.nadp) обновляется из sectionTitles только если значение непустое.
6. Для всех подключаемых секций (услуги, портфолио, галерея, мастер: фото/цитата/био, отзывы, курсы, FAQ, контакты, футер, ссылки WhatsApp/Telegram): значения выводятся через esc()/rich() вместо сырого innerHTML; изображения — через mediaUrl с fallback на config.fallbackImages только при отсутствии файла; сортировка — как вернул сервер; даты отзывов выводить годом (как в макете: «Мария, 2024»).
7. Галерея: если у записи нет поля layout (появится на этапе 6) — чередуй раскладку по текущему шаблону макета (позиции 1 и 4 — класс v2, позиция 5 — h2, остальные без класса) и оформи это как временную функцию с комментарием TODO(stage 6).
8. Оверлей: убери inline display:flex в index.html; показывай оверлей из app.js только если загрузка длится дольше 400 мс; скрывай его в finally и принудительно через 3 секунды. Страница без JS остаётся читаемой.
9. Проверки на копии БД (Strapi :1399, frontend :3000, api-base-url указывает на :1399 без изменения index.html — например через временный перехват/прокси или временную копию HTML в _audit/): запусти e2e/tests/strapi-data.spec.ts, calculator.spec.ts, before-after.spec.ts, portfolio.spec.ts, faq.spec.ts, publish-unpublish.spec.ts (ТОЛЬКО эти; НЕ запускай empty-data.spec.ts — он содержит DELETE по БД). Исправляй ТЕСТЫ только если они ожидают неверное (например, обращаются к плоскому/старому формату), и перечисли каждое такое исправление в отчёте.
10. Ручной сценарий на копии: в админке копии измени название услуги и опубликуй — обнови сайт — убедись, что изменение появилось; снять запись с публикации — исчезла/осталась статика по правилу п.4; создай и опубликуй новую услугу — появилась, картинка не чужая (если нет изображения — fallback из config).

## 6. Ограничения
- Не менять CSS, изображения, схемы, backend; не добавлять зависимости; не удалять fallbackData (этап 7) и тестовую FAQ.
- Не менять внешний вид: итоговые DOM-структуры и классы идентичны текущему index.html (сравни скриншоты).
- Не запускать empty-data.spec.ts, reset-db.js, resetDatabase(), seed/legacy-скрипты.
- Не использовать innerHTML с непроверенными значениями.
- Не менять структуру ответа API (этап 4).

## 7. Критерии готовности
- app.js вызывает рендереры; ни один не вызывается при статусе не 'ok'.
- Изменение/публикация/снятие с публикации записи в CMS отражается на сайте для услуг, портфолио, галереи, отзывов, курсов, FAQ, контактов (где поля уже есть).
- Переключатель «было/стало» работает при клике по любой из 5 вкладок и показывает все 5 работ (и в режиме без CMS).
- Ошибка одной секции (имитируй throw) не мешает остальным.
- Значения из CMS экранируются; <script>/onerror в тексте записи не исполняется.
- strapi-data.spec.ts и перечисленные в п.9 тесты проходят; визуально страница совпадает с baseline при данных из сидирования.

## 8. Проверки
Playwright-тесты из п.9; ручной сценарий п.10; тест XSS: создай на копии запись FAQ с ответом «<img src=x onerror=alert(1)>» — оповещение не срабатывает, текст/HTML безопасен; имитация падения API (остановить Strapi) — сайт остаётся статическим и работоспособным; сравнение скриншотов секций с baseline.

## 9. Отчёт
Список изменённых файлов; какие поля CMS теперь реально выводятся, какие намеренно оставлены статикой до этапов 6–7; изменённые тесты и причина; список наблюдаемых визуальных отличий (должен быть пуст); предупреждение пользователю про тестовую FAQ; команда отката (git revert коммита этапа).
````

---

## Этап 6. CMS: аддитивные поля для зашитого бизнес-контента и наполнение

- **Цель:** сделать редактируемым через админку бизнес-контент, который сейчас зашит.
- **Зависимости:** этапы 0, 2 (можно параллельно с 4).
- **Ожидаемый результат:** новые необязательные поля и два новых компонента; значения перенесены из текущего HTML; Edit View цел.
- **Критерий перехода:** API отдаёт новые поля, Edit View всех затронутых типов открывается и сохраняется, существующие данные не изменены.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 6. Расширение модели CMS (только аддитивно) и наполнение
Предварительные этапы: 0 (бэкап), 1 (draft-версии), 2 (целостность компонентов). Если этапы 1–2 не выполнены (у документов нет draft, coordinates не связан) — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: backend/ — Strapi 5.64.0 (JavaScript), SQLite backend/.tmp/data.db, схемы в backend/src/api/*/content-types/*/schema.json и backend/src/components/shared/*.json. Single: homepage, site-setting; Collection: service, portfolio-work, gallery-image, review, training-course, faq. Frontend (frontend/index.html + frontend/assets/js/**) показывает бизнес-контент, которого пока нет в CMS.

## 2. Цель
Добавить в схему недостающие поля так, чтобы весь бизнес-контент сайта можно было редактировать в админке; заполнить их значениями, дословно взятыми из текущего frontend/index.html; ничего не ломая в существующих данных.

## 3. Исходная проблема (подтверждено аудитом: реестр hardcode)
В index.html и JS зашиты бизнес-данные, для которых нет полей: eyebrow героя («Перманентный макияж в Лиде»); подпись под фото героя («Мастер-инструктор по перманенту и ламинированию» — сейчас ошибочно берётся homepage.masterDescription); счётчик и подпись рейтинга («4,7 · 10 оценок на Яндекс Картах», в CMS есть только homepage.rating); ценовая полоса из 4 акцентов (.polosa); H2 и подзаголовки секций (Работы, Зоны и цены, Отзывы, Обучение, Вопросы), примечание к ценам; роль мастера («мастер-инструктор»), автор цитаты («Ольга, отзыв на Яндекс Картах»); подписи вкладок «было/стало» (Губы, Стрелки, Старая стрелка, Серые брови, Брови; в CMS portfolio-work.category = Губы, Веки, Веки, Брови, Брови); раскладка галереи (v2/h2); блок «Как добраться» (остановка, парковка, режим работы с пометкой «по предварительной записи»); хэндлы соцсетей (@katja_lami, @ekarerina_bogatko_pm); теглайн «Перманентный макияж · Лида». В homepage.heroTitle/heroDescription нет разметки акцентов (в HTML: <em>не нужно рисовать</em> в H1 и <b>Консультация и эскиз бесплатно.</b> в lead). Конвенция акцентов (вводится этапом 5, frontend/assets/js/modules/safe.js): [[текст]] → <em>, **текст** → <b>.
Существующие схемы: homepage (heroTitle, heroDescription, heroImage, heroButtons, rating, masterName, masterDescription, masterImage, masterQuote, benefits, sectionTitles, seo), shared.section-titles (servicesTitle, portfolioTitle, galleryTitle, reviewsTitle, trainingTitle, faqTitle; все required, есть defaults), site-setting (studioName, contact, socialLinks, logo, copyrightText, seo), shared.contact (phone, address, openingHours, coordinates, yandexMapsUrl, email), shared.social-links (telegramUrl, instagramUrl, whatsappUrl, viberUrl).

## 4. Область изменений
Разрешено: правки ТОЛЬКО добавлением атрибутов/компонентов в: homepage/schema.json, site-setting/schema.json, portfolio-work/schema.json, gallery-image/schema.json, components/shared/section-titles.json, components/shared/social-links.json, components/shared/contact.json; два НОВЫХ компонента shared.price-highlight и shared.direction-item; новый скрипт backend/scripts/maintenance/seed-new-fields.js (Document Service). Автогенерируемые backend/types/generated/*.d.ts обновляются Strapi сами. Запрещено менять/удалять существующие атрибуты и типы.

## 5. Пошаговый план
1. Прочитай актуальные схемы и значения в текущем index.html (дословно). Сообщи расхождения с описанием.
2. Сделай новый бэкап (БД + uploads) в _audit/backups/<timestamp>/ с SHA-256; Strapi остановлен. Работай на копии (_audit/work/, PORT=1399).
3. Добавь атрибуты (ВСЕ необязательные, без required, чтобы существующие записи оставались валидными):
   homepage: heroEyebrow (string, max 80); heroCaption (string, max 160); ratingCount (integer, min 0); ratingLabel (string, max 80; пример «оценок на Яндекс Картах»); masterRole (string, max 80); masterQuoteAuthor (string, max 100); priceHighlights (component repeatable shared.price-highlight).
   shared.price-highlight (новый): value (string, required, max 20, напр. «290 Br»), caption (string, required, max 60).
   shared.section-titles (добавить): portfolioHeading, portfolioSubtitle, servicesHeading, servicesSubtitle, servicesNote, reviewsHeading, trainingHeading, trainingSubtitle, faqHeading, contactsEyebrow (все string, max 200 для subtitle/note, 120 для heading/eyebrow). В description каждого поля укажи конвенцию акцентов «[[слово]] → курсив».
   site-setting: tagline (string, max 100).
   shared.contact (добавить): directions (component repeatable shared.direction-item).
   shared.direction-item (новый): text (string, required, max 200).
   shared.social-links (добавить): telegramHandle (string, max 60), instagramHandle (string, max 60).
   portfolio-work: tabLabel (string, max 40).
   gallery-image: layout (enumeration: default, tall, wide; default 'default').
   Не добавляй поле на галерейный заголовок — в макете его нет.
4. Запусти Strapi на КОПИИ (develop-режим не нужен; start подтянет изменения схемы). Убедись: старт без ошибок; новые колонки/таблицы созданы; число строк и значения существующих данных не изменились (сравни с _audit/BASELINE.md и снимком API); в Content Manager новые поля видны в Edit View каждого затронутого типа. Если поле не отображается в Edit View из-за сохранённого layout — добавь его штатным способом (Configure the view в админке копии либо Document-совместимый API Content Manager configuration), НЕ правкой таблицы strapi_core_store_settings через SQL.
5. Реализуй backend/scripts/maintenance/seed-new-fields.js (createStrapi + strapi.documents): идемпотентно заполняет новые поля, берёт значения ДОСЛОВНО из frontend/index.html (парсер или аккуратно вынесенные константы, сверенные с HTML): homepage (heroEyebrow, heroCaption, ratingCount=10, ratingLabel, masterRole, masterQuoteAuthor, priceHighlights из .polosa); section-titles (headings/subtitles/note из HTML секций; для акцентов используй [[…]]); site-setting (tagline), contact.directions (3 пункта блока «Как добраться»), social-links (handles); portfolio-work.tabLabel (по порядку вкладок .vkl: Губы, Стрелки, Старая стрелка, Серые брови, Брови — сопоставь с работами по порядку sortOrder/по изображениям p29, p21, p25, p26, p28); gallery-image.layout (позиции 1 и 4 — tall, позиция 5 — wide, остальные default). Дополнительно обнови homepage.heroTitle и heroDescription, добавив метки акцентов: «…которые [[не нужно рисовать]] по утрам», «…**Консультация и эскиз бесплатно.**» — только если текущее значение в БД совпадает с ожидаемым без разметки; иначе пропусти и сообщи.
   Все записи делай через documents().update(...) и затем publish (чтобы существовали draft и published версии согласованно). Флаги --dry-run (по умолчанию) и --apply. Если значение в БД уже непустое — не перезаписывай (кроме heroTitle/heroDescription по условию выше).
6. Проверь на копии: GET /api/homepage?populate=... и /api/site-setting с явным populate возвращают новые поля (включая priceHighlights и contact.directions); Edit View всех затронутых типов открывается и сохраняется без ошибок (Playwright/ручная проверка); существующие данные не изменились; Edit View homepage с draft и published версиями корректен.
7. ОСТАНОВИСЬ и запроси подтверждение; затем перенеси изменения схемы (они уже в git-файлах) и выполни seed-скрипт на основной БД после нового бэкапа. Повтори проверки.

## 6. Ограничения
- Только аддитивные изменения схемы: не удалять и не переименовывать атрибуты, не менять типы/required существующих полей, не пересоздавать Content Types и не менять collectionName.
- Новые поля необязательны, существующие записи остаются валидными.
- Не использовать raw SQL; не запускать legacy-скрипты и e2e-тесты с DELETE.
- Значения контента брать из текущего HTML, не придумывать.
- Не менять frontend (этап 7), права и роуты.
- Не показывать в отчёте секреты.

## 7. Критерии готовности
- Strapi стартует; новые поля есть в схеме, API и Edit View.
- Существующие значения всех документов неизменны (кроме разрешённых heroTitle/heroDescription).
- Все новые поля заполнены; draft и published версии согласованы.
- Edit View каждого затронутого типа открывается, сохраняется и публикуется без ошибок валидации.

## 8. Проверки
Сравнение JSON-снимков до/после (только добавление ключей); SQL read-only: счётчики строк, отсутствие component_type IS NULL, наличие draft+published для каждого документа; скриншоты Edit View; идемпотентность (повторный --apply ничего не меняет); проверка отката на копии: восстановление бэкапа возвращает исходную схему/данные (git checkout файлов схем + восстановление БД).

## 9. Отчёт
Список добавленных атрибутов и компонентов; значения, внесённые в БД (по документам); изменённые файлы; результаты проверок; план отката (восстановить БД из бэкапа и откатить файлы схем через git); замечания (например, поля, которые владельцу нужно заполнить вручную).
````

---

## Этап 7. Frontend: вывод новых полей и удаление зашитого бизнес-контента из JS

- **Цель:** hero, ценовая полоса, подписи/заголовки секций, контакты, мастер, рейтинг, курсы — из CMS; убрать копию сайта из `fallbackData`.
- **Зависимости:** этапы 5, 6.
- **Ожидаемый результат:** бизнес-тексты не зашиты в `render*.js` и `data.js`; HTML остаётся стартовым состоянием.
- **Критерий перехода:** грепом не найдены бизнес-строки в JS; редактирование любого поля в админке меняет сайт; визуально без регрессии.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 7. Вывод новых полей CMS и удаление зашитого бизнес-контента из JS
Предварительные этапы: 4 (API-клиент), 5 (render подключён), 6 (новые поля есть в API и заполнены). Если API не отдаёт поля homepage.heroEyebrow, heroCaption, ratingCount, ratingLabel, masterRole, masterQuoteAuthor, priceHighlights, section-titles.*Heading/*Subtitle/servicesNote, site-setting.tagline, contact.directions, social-links.*Handle, portfolio-work.tabLabel, gallery-image.layout — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: frontend/ — статический HTML + Vanilla JS ES-модули (точка входа frontend/index.html → assets/js/app.js; модули в assets/js/modules/: api.js, strapi.js, config.js, data.js, safe.js, render*.js, calculator.js, beforeAfter.js, observer.js). Backend — Strapi 5.64.0, REST http://localhost:1337/api (плоский формат ответа). Статический HTML остаётся стартовым состоянием и fallback при пустом/ошибочном ответе CMS. Конвенция акцентов в текстах CMS: [[слово]] → <em>слово</em>, **слово** → <b>слово</b>, реализована в safe.js (inline()).

## 2. Цель
Вывести из CMS все бизнес-тексты, которые на этапе 5 были намеренно оставлены статикой, и удалить дубль сайта (fallbackData с бизнес-текстами) и зашитые в render*.js строки. Дизайн не менять.

## 3. Исходная проблема (подтверждено аудитом)
- Hero: H1, lead, eyebrow, подпись под фото и факты (рейтинг, часы, адрес) выводятся из HTML/fallbackData.hero (data.js: facts, ratingCount: 10, masterDesc = masterDescription — ошибка смысла, ISS-13).
- Ценовая полоса .polosa: статический HTML; renderServices.js строит её из первых 4 услуг (неверно, ISS-15) — на этапе 5 эта часть отключена.
- Заголовки (h2), подзаголовки (.mut) и примечание к ценам (.primech) — зашиты в HTML и в строки внутри render*.js («Потяните шторку и&nbsp;сравните <em>сами</em>», «Отметьте, что хотите, и&nbsp;отправьте <em>одним сообщением</em>», «Что пишут <em>клиентки</em>», «Хотите сами стать мастером? <em>Научу</em>», «Коротко о&nbsp;главном»).
- О мастере: fallbackData.master (title «мастер-инструктор», quoteAuthor, benefits) — при том что homepage.benefits есть в CMS и не используется (ISS-14); блок рейтинга в #otzyvy («4,7 / 10 оценок на Яндекс Картах») статичен.
- Контакты: renderContacts.js зашивает «@katja_lami» и «@ekarerina_bogatko_pm»; список «Как добраться» (остановка, парковка, режим) берётся из fallbackData.contacts.stopName/parking (ISS-14).
- Обучение: «Курсы от 450 Br» зашито в HTML (kursy-niz); price курсов в CMS не используется.
- Футер: теглайн зашит; в index.html есть черновая пометка «Черновик сайта, 29.11.2026…» (решение владельца — не трогать без подтверждения).
- Типографика: в H1 и заголовках в исходнике стоят &nbsp; после коротких слов (и, не, по); редактор в CMS вводит обычные пробелы.

## 4. Область изменений
Разрешено: frontend/assets/js/modules/render*.js, data.js (в т.ч. удаление fallbackData), safe.js (добавить typo()), app.js (передача данных), frontend/index.html — ТОЛЬКО если для вывода нужен data-атрибут/класс-хук без изменения внешнего вида. Запрещено: CSS, изображения, backend, схемы.

## 5. Пошаговый план
1. Прочитай текущие render*.js, data.js, app.js, index.html и ответы API с новыми полями; сопоставь поля CMS ↔ места в DOM; перечисли расхождения.
2. safe.js: typo(text) — вставляет неразрывный пробел после коротких предлогов/союзов/частиц («и», «в», «к», «с», «о», «у», «на», «по», «не», «за», «от», «до», «из», «для») и перед тире; применяется к заголовкам и lead после esc(), до inline(). Покрой тестами (node --test).
3. Hero: H1 = inline(typo(esc(homepage.heroTitle))); lead = inline(esc(heroDescription)); eyebrow (.nadp) = heroEyebrow; подпись (.podp) = <b>masterName</b> + heroCaption (НЕ masterDescription); факты (.fakty): «{rating с запятой} · {ratingCount} {ratingLabel}», режим работы (contact.openingHours), адрес (contact.address без префикса «г. », как в макете «ул. 7 Ноября, 8к1» — сопоставь с HTML); если поле пустое — оставь статический фрагмент.
4. Ценовая полоса: .polosa из homepage.priceHighlights (value + caption); если массив пуст — HTML не трогать; удали построение полосы из services в renderServices.js.
5. Секции: h2 и подзаголовки (.mut) и .primech из section-titles (portfolioHeading/Subtitle, servicesHeading/Subtitle/servicesNote, reviewsHeading, trainingHeading/Subtitle, faqHeading) через inline(typo(esc())); контакты — contactsEyebrow; заголовок «Как добраться» берётся из CMS, h2 контактов = contact.address. Если поле пусто — не трогать DOM.
6. Портфолио: подпись вкладки = tabLabel ?? (category, если уникальна, иначе title).
7. Галерея: класс раскладки из layout (tall → v2, wide → h2, default → без класса), удали временную функцию TODO(stage 6) из этапа 5; height/width атрибуты по классам сохрани прежними.
8. О мастере: h2 «{masterName}, <em>{masterRole}</em>»; био — rich(masterDescription); цитата — masterQuote + masterQuoteAuthor; список — из homepage.benefits (title, упорядочено по sortOrder компонента); рейтинг в #otzyvy — «{rating} / {ratingCount} {ratingLabel}» с переводом строки как в макете.
9. Контакты: список «Как добраться» — из contact.directions (text) вместо stopName/parking; кнопки соцсетей — handle из socialLinks.*Handle (если нет — извлечь из URL: t.me/<handle>, instagram.com/<handle>); телефон — из contact.phone (tel: только цифры и «+»); Яндекс.Карты — contact.yandexMapsUrl.
10. Обучение: «Курсы от N Br» = минимальная положительная price среди курсов (формат «Курсы от 450 Br», валюта Br как в HTML); если price нет — HTML не трогать. Описание/длительность/изображение курса в дизайне отсутствуют — не выводить.
11. Футер: теглайн = site-setting.tagline; copyright = copyrightText; черновую пометку НЕ удалять (решение владельца), только сообщить о ней в отчёте.
12. data.js: удали fallbackData с бизнес-текстами и все ссылки на него; оставь только технические константы (config.fallbackImages). Поле data.wa/data.tg: значение из CMS, иначе значение из текущего DOM (#wa/#tg href) — чтобы калькулятор не терял ссылки.
13. Убедись, что ни в render*.js, ни в data.js не осталось русскоязычных бизнес-строк (допустимы только интерфейсные: «Было:», «Стало:», aria-подписи «звёзд», «Добавить в запрос», тексты сообщения калькулятора в calculator.js).
14. Проверки на копии БД: страница с данными из сидирования визуально идентична baseline (скриншоты секций; визуальные тесты e2e/tests/visual-regression.spec.ts — запускать, но снапшоты НЕ перезаписывать); для каждого нового поля измени значение в админке копии, опубликуй и убедись, что сайт изменился; очисти поле — секция возвращается к статике без ошибок.

## 6. Ограничения
- Не менять CSS, изображения, схемы, backend, права; не добавлять зависимости.
- Не удалять статический HTML-контент (он остаётся fallback).
- Не переносить в CMS техническую логику (калькулятор, шторка, анимации).
- Не запускать empty-data.spec.ts и скрипты с DELETE; не перезаписывать e2e-снапшоты без согласования.
- Не удалять черновую пометку футера без подтверждения владельца.

## 7. Критерии готовности
- fallbackData с бизнес-текстами удалён; grep по русским строкам в render*.js/data.js находит только допустимые интерфейсные.
- Редактирование каждого из полей (hero, ценовая полоса, подписи секций, контакты, мастер, рейтинг, курсы, футер) в админке меняет сайт; очистка поля возвращает статику.
- Внешний вид без регрессии (скриншоты).
- Консоль без ошибок; сбой одной секции не влияет на остальные.

## 8. Проверки
node --test frontend/tests; grep -nP "[А-Яа-яЁё]{4,}" frontend/assets/js/modules/*.js (интерпретировать вручную); Playwright visual-regression и strapi-data (без перезаписи снапшотов); ручной сценарий «изменить поле → опубликовать → обновить сайт» для каждого поля; тест XSS для новых полей.

## 9. Отчёт
Таблица «поле CMS → элемент DOM»; удалённый код; список оставшихся статических фрагментов с причиной; результаты тестов; визуальные отличия (должны отсутствовать); команда отката.
````

---

## Этап 8. Медиа, SEO и структурированные данные из CMS

- **Цель:** `<head>`, Open Graph/Twitter, JSON-LD и адаптивные изображения управляются CMS; без риска снять `noindex`.
- **Зависимости:** этапы 5, 6.
- **Ожидаемый результат:** SEO-поля из `homepage.seo`/`site-setting.seo` применяются; JSON-LD собирается из CMS.
- **Критерий перехода:** проверка DOM `<head>` и JSON-LD; SEO-тесты зелёные; `noindex` JS не снимает.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 8. Media, SEO и JSON-LD из CMS
Предварительные этапы: 4 (API-клиент, mediaUrl), 5 (render подключён), 6 (поля CMS). Работа — во frontend и, при необходимости, в данных SEO через админку.

## 1. Контекст
Проект «bogatko-lida»: frontend/ — статический HTML + Vanilla JS; Strapi 5.64.0, REST http://localhost:1337/api. Компонент shared.seo: metaTitle (required, ≤60), metaDescription (required, ≤160), ogImage (media), canonicalUrl, noIndex (boolean, default false); подключён к homepage.seo и site-setting.seo. Медиа Strapi 5: объект {url, formats{thumbnail, xsmall, small, medium, large…}, width, height}; провайдер local, файлы по /uploads/….

## 2. Цель
Управлять метаданными страницы, Open Graph/Twitter, canonical и JSON-LD из CMS и использовать адаптивные варианты изображений, не рискуя случайно открыть сайт для индексации.

## 3. Исходная проблема (подтверждено аудитом)
- ISS-17: <title>, meta description, OG-теги, <meta name="robots" content="noindex"> и два JSON-LD (BeautySalon, FAQPage) зашиты в frontend/index.html; FAQPage не совпадает с FAQ из CMS; og:image — абсолютный URL https://maltode.github.io/chernovik/bogatko-lida/og.png; shared.seo.* из CMS не используется ни одним модулем. В БД: homepage.seo (metaTitle «Студия перманентного макияжа Екатерины Богатко, Лида», metaDescription, noIndex=false) заполнен; ogImage у shared.seo не привязан (файл og.png загружен и привязан только как site-setting.logo).
- Тесты e2e/tests/seo.spec.ts (Open Graph, Twitter Card, meta description) падают: проверь причины (в HTML нет twitter:*-тегов).
- ISS-18: изображения курсов в CMS не привязаны, feature.icon не используется; в дизайне слотов для них нет.
- Изображения выводятся только через url (оригинал); варианты formats.* не используются; <img> имеют width/height (нужно сохранить, чтобы не было CLS).
- Решение владельца по noindex: пока не принято; JS не должен снимать статический noindex.

## 4. Область изменений
Разрешено: frontend/index.html (только <head>: добавление статических twitter:*-тегов и canonical-заглушки; без изменения body), новый модуль frontend/assets/js/modules/seo.js, app.js (вызов), strapi.js (mediaUrl srcset-хелпер), render*.js (srcset/sizes для изображений), e2e/tests/seo.spec.ts (только если тест ожидает неверное). Данные SEO правятся в админке/скриптом через Document Service (скрипт maintenance, по необходимости).

## 5. Пошаговый план
1. Изучи index.html <head>, seo.spec.ts, результаты падений в e2e/test-results (seo-*), homepage.seo и site-setting.seo в API (с populate[seo][populate]=ogImage). Сообщи расхождения.
2. seo.js: applySeo(homepage, siteSettings): document.title = seo.metaTitle (если задан); meta[name=description]; og:title, og:description, og:image (абсолютный URL через mediaUrl; если ogImage нет — оставить статический), og:url/canonical — из seo.canonicalUrl, иначе оставить как есть; twitter:card/title/description/image. Meta-теги создавать, если отсутствуют. Значения писать через textContent/setAttribute (без innerHTML).
3. noindex: JS может ТОЛЬКО ДОБАВИТЬ noindex (если seo.noIndex === true), но никогда не удаляет статический <meta name="robots" content="noindex">. Сообщи пользователю, что снятие noindex — ручное решение владельца (правка index.html).
4. JSON-LD: собери BeautySalon из site-setting (studioName, contact.phone, contact.address, contact.openingHours, contact.coordinates → geo, socialLinks → sameAs, url = canonical/location.origin, image = ogImage/logo) и FAQPage из data.faqs (answer → plain text без HTML через rich()→textContent); обнови существующие <script type="application/ld+json"> (по @type), не создавая дубликатов; при отсутствии данных оставь статические блоки.
5. Статический <head>: добавь недостающие twitter:*-теги со значениями, согласованными с текущими OG (как значения по умолчанию, без выдумывания нового текста); og:image-ссылку с чужим доменом не меняй автоматически, но перечисли в отчёте как вопрос владельцу.
6. Изображения: в strapi.js добавь srcset(media) из formats (small/medium/large + оригинал) и в render*.js проставляй srcset и sizes (разумные значения под текущие CSS-размеры) для изображений услуг, портфолио, галереи, героя, мастера; сохрани width/height и loading. При отсутствии formats — только src. Fallback на config.fallbackImages только при отсутствии файла (проверка onerror для CMS-изображений допускается).
7. Курсы и feature.icon: в дизайне слотов нет — не добавлять; в отчёте перечисли как «поля без потребителя» и предложи варианты владельцу.
8. Тесты: обнови/добавь проверки DOM <head> и JSON-LD; запусти seo.spec.ts; исправляй сам тест ТОЛЬКО если он ожидает неверное (опиши).
9. Ручная проверка на копии БД: измени homepage.seo.metaTitle/description в админке и опубликуй — убедись, что <title>/meta/OG/JSON-LD обновились; добавь ogImage — og:image становится абсолютным URL; поставь noIndex=true — добавляется robots noindex; поставь false — статический noindex НЕ исчезает.

## 6. Ограничения
- Не удалять статический noindex и не менять индексируемость сайта.
- Не менять CSS, дизайн body, схемы, backend; не добавлять зависимости.
- Не выдумывать SEO-тексты: только значения из CMS и существующие значения HTML.
- Не загружать и не перепривязывать файлы в Media Library без подтверждения.

## 7. Критерии готовности
- <title>, description, OG, Twitter, canonical и JSON-LD берутся из CMS при наличии данных и остаются статическими при отсутствии.
- JSON-LD FAQPage соответствует FAQ из CMS; дубликатов JSON-LD нет.
- Изображения используют srcset/sizes без сдвигов макета.
- seo.spec.ts проходит (либо исправленные ожидания описаны).
- Статический noindex никогда не снимается скриптом.

## 8. Проверки
Playwright/DOM-проверки <head> и JSON-LD (JSON.parse + проверка полей); ручные сценарии п.9; Lighthouse/сетевая вкладка — изображения подгружаются подходящего размера; сравнение скриншотов (нет CLS/смещений).

## 9. Отчёт
Список изменённых файлов; таблица «поле CMS → тег/узел»; вопросы владельцу (noindex, og:image на чужом домене, поля без потребителя); результаты тестов.
````

---

## Этап 9. Функциональное и регрессионное тестирование (ключевой сценарий)

- **Цель:** доказать полный цикл «создать → опубликовать → увидеть → изменить → увидеть» и работоспособность Edit View; сделать тесты безопасными.
- **Зависимости:** этапы 1–8.
- **Ожидаемый результат:** e2e-набор против изолированной копии БД; опасные хелперы заменены безопасными.
- **Критерий перехода:** все функциональные сценарии зелёные; отчёт о регрессии по baseline.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 9. Функциональное и регрессионное тестирование
Предварительные этапы: 0–8. Если этапы 1, 2 (данные), 5, 7 (рендер и поля) не выполнены — остановись и сообщи.

## 1. Контекст
Проект «bogatko-lida»: e2e/ — Playwright (e2e/playwright.config.ts: baseURL http://localhost:3000, проекты chromium/firefox/webkit desktop + tablet + mobile), тесты в e2e/tests/*.spec.ts, снапшоты e2e/tests/snapshots и e2e/tests/baseline, артефакты e2e/test-results (закоммичены). Backend — Strapi 5.64.0, frontend — статика (npx serve frontend -l 3000).

## 2. Цель
Подтвердить работоспособность интеграции CMS ↔ сайт и Edit View воспроизводимыми автоматическими и ручными проверками на изолированной копии БД; сделать тестовую инфраструктуру безопасной для данных.

## 3. Исходная проблема (подтверждено аудитом)
- ISS-24: DbHelper.resetDatabase() (e2e/tests/fixtures.ts:158–170) и e2e/scripts/reset-db.js делают DELETE FROM по всем не-strapi_ таблицам SQLite; empty-data.spec.ts:12 вызывает resetDatabase(); путь ../backend/.tmp/data.db сейчас резолвится в несуществующий e2e/backend/.tmp/data.db, поэтому инертно, но опасно при исправлении пути.
- ISS-21: docs/TEST_REPORT.md: 261/370 (71 %); Strapi Data Integration 2/12; Responsiveness 63 %; Visual 45 %; «All Sections Rendering 12/12» проходит из-за статического HTML (тесты не отличают CMS-данные от зашитых).
- Тесты фикстур обращаются к API по http://localhost:1337 (fixtures.ts:34–69).
- После этапов 5–8 секции должны рендериться из CMS.

## 4. Область изменений
Разрешено: e2e/tests/*.spec.ts и fixtures.ts, e2e/playwright.config.ts, e2e/scripts/*, новые файлы e2e/tests/cms-flow.spec.ts и e2e/tests/admin-edit-view.spec.ts, docs/TEST_REPORT.md (корректировка достоверности), _audit/stage9/. Запрещено: исходный код frontend/backend (кроме прямых багфиксов, найденных тестами — их оформить отдельным списком и согласовать), схемы, данные основной БД.

## 5. Пошаговый план
1. Изучи fixtures.ts, playwright.config.ts, spec-файлы, результаты e2e/test-results и docs/TEST_REPORT.md. Составь таблицу «тест → что проверяет → зависит ли от CMS-данных».
2. Изоляция данных: тесты запускаются ТОЛЬКО против Strapi на копии БД (PORT 1399 или переменная E2E_API_URL) — вынеси базовые URL в переменные окружения (по умолчанию http://127.0.0.1:1399); добавь защиту: если путь к БД/URL указывает на основную БД backend/.tmp/data.db — тест-сьют завершается ошибкой. Замени DbHelper.resetDatabase() и e2e/scripts/reset-db.js безопасной реализацией: «восстановить копию из эталонного снимка _audit/baseline» (копирование файла между запусками), а не DELETE. Тест «Empty Data Handling» перепиши на подмену ответов API (page.route) вместо стирания БД.
3. Ключевой сценарий (e2e/tests/cms-flow.spec.ts; выполняется через Admin API копии с тестовым админом из переменных окружения E2E_ADMIN_EMAIL/E2E_ADMIN_PASSWORD, не из кода): (1) создать запись (например, услугу) через Content Manager API; (2) заполнить поля; (3) опубликовать; (4) проверить, что GET /api/services содержит запись; (5) открыть сайт и убедиться, что запись появилась в секции; (6) изменить запись; (7) опубликовать; (8) убедиться, что сайт показывает новый текст; (9) снять с публикации — запись исчезла с сайта, остальные секции целы; (10) удалить тестовую запись (в копии БД). Аналогичные короткие сценарии для faq, review, gallery-image, portfolio-work (новая работа получает вкладку), training-course; homepage/site-setting: изменение поля → публикация → отражение на сайте.
4. Edit View (e2e/tests/admin-edit-view.spec.ts): логин в Admin UI копии; открыть Edit View homepage, site-setting и по одной записи каждого collection type (включая сидированные); утверждения: страница отрисовала форму с данными (поле heroTitle/name/title непусто), нет необработанных ошибок консоли, нет сетевых ответов 4xx/5xx на content-manager; сделать изменение, сохранить, опубликовать, обновить — данные сохранились.
5. Изоляция секций: тест, где API отдаёт 500 для одного эндпоинта (page.route) — остальные секции рендерятся; тест «API недоступен» — страница остаётся статической, оверлей не блокирует контент более 3 секунд.
6. Безопасность вывода: тест XSS (значение с <img onerror> в FAQ/отзыве) — не исполняется.
7. Регресс: запусти весь набор на копии БД в проектах chromium-desktop, firefox-desktop, chromium-mobile; классифицируй каждое падение: (а) ошибка продукта (→ список для исправления), (б) устаревший/некорректный тест (исправь тест), (в) визуальный дрейф — не перезаписывай снапшоты без явного согласия пользователя, приложи diff-картинки.
8. Обнови docs/TEST_REPORT.md: фактические цифры, пометка, какие тесты раньше проходили на статическом HTML; перечисли, что удалено/переписано. Добавь docs/CMS_INTEGRATION_TESTING.md: как запускать тесты безопасно.
9. Ручной чек-лист для пользователя (docs/MANUAL_CHECKLIST.md): шаги из ключевого сценария и проверка Edit View в браузере.

## 6. Ограничения
- Никаких тестов против основной БД; никаких DELETE по контентным таблицам вне копии.
- Не перезаписывать e2e-снапшоты без согласования; не менять исходный код продукта (кроме согласованных багфиксов).
- Креды тестового админа — только через переменные окружения; не коммитить.
- Не добавлять зависимости без необходимости.

## 7. Критерии готовности
- Тест-сьют не может запуститься против backend/.tmp/data.db (защита проверена).
- cms-flow.spec.ts: создание → публикация → появление на сайте → изменение → отражение → снятие с публикации → исчезновение — зелёные для service, faq, review, gallery-image, portfolio-work, training-course, а также изменение homepage/site-setting.
- admin-edit-view.spec.ts зелёный для всех типов.
- Остальные падения классифицированы; ошибок продукта нет либо они описаны с приоритетом.
- docs/TEST_REPORT.md достоверен.

## 8. Проверки
Запуск полного набора с отчётом; повтор запусков (стабильность: 3 прогона); попытка запуска с путём на основную БД (должна быть отказана); просмотр diff-картинок; ручной чек-лист выполнен пользователем.

## 9. Отчёт
Таблица результатов по проектам и спекам; список классифицированных падений; изменённые/созданные файлы; найденные ошибки продукта; решение по снапшотам; инструкция безопасного запуска.
````

---

## Этап 10. Гигиена репозитория (опционально; обязателен, если репозиторий публичный)

- **Цель:** убрать из git `node_modules`, секреты, БД и артефакты тестов; не переписывать историю без согласия.
- **Зависимости:** этап 9 (не раньше, чтобы не мешать диагностике).
- **Ожидаемый результат:** корректный `.gitignore`, индекс без тяжёлых/секретных файлов, ротация секретов.
- **Критерий перехода:** `git ls-files` без `node_modules`, `.env`, `.tmp`; проект запускается из чистого клона.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 10. Гигиена репозитория (индекс git, секреты, артефакты)
Предварительные этапы: 0 (бэкап), 9 (тесты пройдены). Выполняется только после явного подтверждения пользователя по каждому из пунктов 5.4 и 5.6. Развёртывание, CI/CD и хостинг — вне области.

## 1. Контекст
Проект «bogatko-lida»: монорепозиторий backend/ (Strapi 5.64.0, SQLite), frontend/, e2e/, docs/. Репозиторий: github.com/lapytko/bogatko-lida.

## 2. Цель
Привести состав репозитория в порядок: исключить из индекса зависимости, секреты, локальные БД и артефакты тестов; ввести шаблон окружения; не потерять рабочие данные и не переписывать историю без согласия.

## 3. Исходная проблема (подтверждено аудитом, коммит f6f1716)
- В индексе git: backend/node_modules (181 319 файлов, ~1.5 ГБ), e2e/node_modules (602 файла); .gitignore содержит только «frontend/node_modules/», «frontend/dist/», «*.log».
- Закоммичены backend/.env (ключи APP_KEYS, API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET; значения dev-типа, но реальные), backend/.tmp/data.db (хеш пароля админа admin@bogatko.local, 3 API-токена в strapi_api_tokens), backend/.strapi/, backend/.strapi-updater.json, e2e/test-results/** (сотни файлов: видео, трейсы), e2e/tests/snapshots (280) и e2e/tests/baseline (140) — снапшоты нужны тестам, остальное — артефакты.
- backend/public/uploads (123 файла) — реальные медиа CMS; в БД ссылки на них.
- Видимость репозитория неизвестна; если он публичен, секреты из .env следует считать скомпрометированными.

## 4. Область изменений
Разрешено: .gitignore (корневой и при необходимости backend/.gitignore, e2e/.gitignore), операции git rm -r --cached для перечисленных путей (файлы на диске НЕ удалять), backend/.env.example (актуализация без значений), docs/REPO_HYGIENE.md. Запрещено: переписывание истории (filter-repo/BFG/force-push) без отдельного письменного согласия; удаление файлов с диска; изменение исходного кода.

## 5. Пошаговый план
1. Прочитай .gitignore, git ls-files (агрегированно по каталогам), размеры. Сообщи расхождения.
2. Убедись, что бэкап этапа 0 актуален; сделай свежий бэкап backend/.tmp/data.db и backend/public/uploads.
3. Подготовь .gitignore: node_modules/ (во всех каталогах), backend/.env, backend/.env.*, !backend/.env.example, backend/.tmp/, backend/.cache/, backend/.strapi/, backend/dist/, backend/build/, backend/.strapi-updater.json, e2e/test-results/, e2e/playwright-report/, _audit/work/, *.log. Снапшоты e2e/tests/snapshots и baseline оставь в git. backend/public/uploads — РЕШЕНИЕ ПОЛЬЗОВАТЕЛЯ: (а) оставить в git, (б) исключить и хранить отдельно; без ответа — оставить в git.
4. С подтверждением пользователя выполни git rm -r --cached --quiet для: backend/node_modules, e2e/node_modules, backend/.env, backend/.tmp, backend/.strapi, backend/.strapi-updater.json, e2e/test-results. Проверь, что файлы остались на диске и проект запускается (backend: npm run develop не требуется, достаточно старта на копии БД; frontend: npx serve).
5. Обнови backend/.env.example: все используемые переменные (из config/*.js): NODE_ENV, HOST, PORT, APP_URL, FRONTEND_URL, CORS_ORIGINS, DATABASE_CLIENT, DATABASE_FILENAME и т. д., APP_KEYS, API_TOKEN_SALT, ADMIN_JWT_SECRET, TRANSFER_TOKEN_SALT, JWT_SECRET — только плейсхолдеры.
6. Ротация секретов — РЕШЕНИЕ ПОЛЬЗОВАТЕЛЯ: если репозиторий публичен или .env когда-либо публиковался, предложи сгенерировать новые значения (node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"), ПОДСКАЖИ порядок (остановить Strapi → заменить .env → пересоздать админ-сессии/API-токены, т. к. старые токены станут невалидны) и сам значения НЕ записывай в репозиторий. Не выполняй ротацию без явного «да».
7. Сообщи пользователю: история git всё ещё содержит старые секреты и БД; очистка истории (git filter-repo) возможна только отдельной задачей с его согласия и необратима для существующих клонов.
8. Создай docs/REPO_HYGIENE.md: что исключено и почему, как поднять проект из чистого клона (npm ci в backend и e2e, создание .env из .env.example), как восстановить БД из бэкапа.
9. Проверь: git ls-files | node-подсчёт файлов по каталогам; git status; чистый клон во временную папку (git clone --depth 1 локального репозитория) → npm ci в backend (если доступна сеть) → старт Strapi на копии БД.

## 6. Ограничения
- Не переписывать историю, не делать force-push, не удалять файлы с диска, не менять код.
- Не печатать значения секретов; не коммитить новые секреты.
- Каждое изменяющее индекс действие — после подтверждения пользователя.
- Не включать в задачу хостинг, CI/CD и развёртывание.

## 7. Критерии готовности
- git ls-files не содержит node_modules, .env, .tmp, .strapi, e2e/test-results; размер индекса резко меньше.
- Локальные файлы на месте; проект запускается.
- .env.example актуален и без значений секретов.
- Пользователь проинформирован об истории и о ротации секретов (решение зафиксировано).

## 8. Проверки
git ls-files | grep -c node_modules → 0; git status чистый; запуск Strapi на копии БД и frontend; сравнение SHA-256 backend/.tmp/data.db до/после (файл не тронут).

## 9. Отчёт
Список изменений индекса; размеры до/после; решения пользователя (uploads, ротация); оставшиеся риски (история); инструкция запуска из чистого клона.
````

---

## Этап 11. Финальный аудит полноты интеграции (только чтение)

- **Цель:** независимо подтвердить, что цели проекта достигнуты.
- **Зависимости:** этапы 0–10 (10 — по решению владельца).
- **Ожидаемый результат:** отчёт `docs/FINAL_AUDIT.md` с матрицей покрытия и результатом ключевого сценария.
- **Критерий перехода:** все пункты чек-листа раздела 9 отмечены; оставшиеся долги перечислены.

````text
Перед изменением файлов изучи результаты предыдущих этапов и актуальное состояние проекта. Не повторяй уже выполненные изменения. Не начинай работу, если необходимые предпосылки не выполнены. Сначала сообщи о выявленных противоречиях.

# ЭТАП 11. Финальный аудит полноты интеграции Strapi ↔ сайт (только чтение)
Предварительные этапы: 0–9 обязательны; 10 — по решению владельца. Это аудит: исходный код, схемы, данные и конфигурацию НЕ изменять (допустимы только отчёт docs/FINAL_AUDIT.md и файлы в _audit/stage11/).

## 1. Контекст
Проект «bogatko-lida»: backend/ — Strapi 5.64.0 (SQLite), frontend/ — статический HTML + Vanilla JS (index.html → assets/js/app.js, modules/*), e2e/ — Playwright. Content Types: homepage, site-setting (single); service, portfolio-work, gallery-image, review, training-course, faq (collection). Цель проекта: Strapi — полноценный источник бизнес-контента; опубликованные записи и их изменения появляются на сайте; админка позволяет открывать и редактировать записи; данные сохранены; архитектура понятна.

## 2. Цель
Независимо проверить достижение целей и составить итоговый отчёт с матрицей покрытия, результатами ключевого сценария и перечнем оставшихся долгов.

## 3. Исходная проблема (что было на момент аудита 2026-12-01, коммит f6f1716)
ISS-01 (render* не подключены), ISS-02 (нет draft-версий → пустой Edit View), ISS-03 (raw SQL-скрипты), ISS-04 (contact.coordinates не связан), ISS-06 (hardcode бизнес-контента), ISS-07–ISS-15 (ошибки обработки данных, fallback, сортировка, портфолио, XSS), ISS-16 (мусор в БД), ISS-17 (SEO/JSON-LD зашиты), ISS-19/20 (права/конфиг), ISS-24/25 (опасные тестовые скрипты, отсутствие SQLite-бэкапа).

## 4. Область изменений
Только создание docs/FINAL_AUDIT.md и файлов _audit/stage11/. Все проверки — на копии БД (PORT 1399), основная БД и код — только чтение.

## 5. Пошаговый план
1. Прочитай _audit/BASELINE.md, отчёты этапов 1–10, git log (по этапам). Составь список заявленных изменений и сверь с кодом (не доверяй отчётам, проверяй сам).
2. Статические проверки: (а) grep: render*.js импортируются и вызываются из app.js; (б) нет обращений к .attributes во frontend; (в) нет русскоязычных бизнес-строк в render*.js/data.js (кроме интерфейсных); (г) нет fallbackData с бизнес-текстами; (д) все innerHTML используют esc/rich; (е) legacy-скрипты защищены guard-ом; (ж) config-предупреждения устранены (лог старта Strapi).
3. Данные (read-only SQL на копии): у каждого документа есть draft и published; нет *_cmps с component_type IS NULL (или остатки задокументированы); contact.coordinates связан; дубли медиа-связей устранены или задокументированы.
4. Edit View: Playwright (admin-edit-view.spec.ts) или ручная проверка — для всех 8 типов Edit View открывается с данными, сохраняется и публикуется.
5. Матрица покрытия: для каждой секции сайта (Header, Hero, ценовая полоса, работы, услуги, калькулятор, галерея, мастер, отзывы, обучение, контакты, FAQ, футер, SEO) установи состояние: «Полностью интегрирован / Частично / Не интегрирован / Не работает», перечисли поля, которые всё ещё берутся из статического HTML, и почему.
6. Ключевой сценарий на копии БД: создать запись в Strapi → заполнить → опубликовать → API возвращает → сайт показывает → изменить → опубликовать → сайт показывает обновление; повторить для service, faq, review, gallery-image, portfolio-work, training-course; для homepage/site-setting — изменить поле и убедиться в отражении. Проверь также снятие с публикации.
7. Отказоустойчивость: остановить Strapi → страница остаётся читаемой; сломать один эндпоинт → остальные секции работают.
8. Регресс: полный прогон e2e на копии; сопоставление с baseline; результат по проектам.
9. Безопасность: XSS-тест на полях CMS; отсутствие секретов во frontend; CORS; статус репозитория (node_modules/.env/.tmp в индексе — если этап 10 выполнен).
10. Составь docs/FINAL_AUDIT.md: сводка; таблица «ISS-XX → статус (Исправлено / Частично / Не исправлено / Отклонено) → доказательство»; матрица покрытия; результаты сценариев; оставшийся долг с приоритетами; вопросы владельцу (тестовая FAQ, noindex, футерная пометка, og:image на чужом домене, поля без потребителя).

## 6. Ограничения
- Не изменять код, схемы, данные, конфиг, зависимости; не запускать миграции и legacy-скрипты.
- Не запускать тесты против основной БД; не перезаписывать снапшоты.
- Не принимать заявления предыдущих отчётов без проверки.
- Не включать в рекомендации хостинг/CI/CD.

## 7. Критерии готовности
- docs/FINAL_AUDIT.md содержит все пункты 5.10 и ссылки на доказательства (логи, скриншоты, SQL).
- Ключевой сценарий выполнен для всех типов контента, результат зафиксирован.
- Edit View подтверждён для всех 8 типов.
- Оставшиеся проблемы перечислены с приоритетами P0–P3.

## 8. Проверки
Те, что описаны в пунктах 5.2–5.9; приложить логи и скриншоты в _audit/stage11/.

## 9. Отчёт
Краткое резюме: что исправлено, что нет, что требует решения владельца; ссылка на docs/FINAL_AUDIT.md; список всех выполненных проверок и их результат.
````

---

# Раздел 9. Финальный чек-лист

Отмечайте только то, что проверено (а не заявлено в отчётах).

**Ключевой пользовательский сценарий** (выполнить на копии БД, затем на рабочей):
- [ ] 1. Создать запись в Strapi (например, услугу).
- [ ] 2. Заполнить все поля (включая изображение).
- [ ] 3. Опубликовать.
- [ ] 4. `GET /api/services` возвращает запись (с `documentId`).
- [ ] 5. Открыть публичный сайт.
- [ ] 6. Запись появилась в секции «Зоны и цены» (с правильной картинкой, а не чужой), доступна в калькуляторе.
- [ ] 7. Изменить запись в CMS (название/цена).
- [ ] 8. Опубликовать изменения.
- [ ] 9. Сайт показывает обновлённое содержимое после перезагрузки.
- [ ] 10. Снять запись с публикации — она исчезла с сайта, остальные секции не пострадали.
- [ ] Сценарий повторён для: FAQ, отзыва, фото галереи, работы «было/стало» (новая вкладка появилась), курса; для Homepage/Site Settings — изменение поля отражается.

**Edit View (отдельно):**
- [ ] Edit View открывается с данными для Homepage и Site Settings.
- [ ] Edit View открывается с данными для **каждой** существующей записи всех шести коллекций (включая сидированные).
- [ ] Для каждого документа в CM API `?status=draft` возвращает непустые данные.
- [ ] Редактирование + сохранение + публикация существующей записи проходят без ошибок валидации (в т. ч. Site Settings с `contact.coordinates`).
- [ ] В консоли Admin Panel нет необработанных ошибок при открытии Edit View.

**Данные и CMS:**
- [ ] Нет строк `*_cmps` с `component_type IS NULL`; `contact.coordinates` связан.
- [ ] Никаких прямых SQL-записей в процессе; legacy-скрипты защищены guard-ом.
- [ ] Существующие записи (включая тестовую FAQ владельца) сохранены; бэкапы восстанавливаются.
- [ ] Новые поля заполнены и редактируются в админке.

**Frontend:**
- [ ] `app.js` вызывает рендереры; сбой одной секции не ломает остальные.
- [ ] Нет обращений к `.attributes`; единый API-клиент; нет дублей `getImageUrl`.
- [ ] Порядок элементов соответствует `sortOrder`; новые элементы не получают чужие картинки.
- [ ] Шторка «было/стало» работает для всех работ, включая новые.
- [ ] Бизнес-контент не зашит в JS; статический HTML — только fallback.
- [ ] Контент из CMS экранируется/санитизируется; XSS-тест пройден.
- [ ] SEO/OG/JSON-LD берутся из CMS; статический `noindex` не снимается автоматически.
- [ ] Остановка Strapi: страница остаётся читаемой и функциональной.

**Тесты и репозиторий:**
- [ ] e2e-набор запускается только на копии БД; защита от запуска на `backend/.tmp/data.db` работает; `DELETE`-хелперы заменены.
- [ ] `docs/TEST_REPORT.md` отражает реальные цифры; `strapi-data.spec.ts` проходит.
- [ ] Предупреждения конфигурации Strapi устранены (cors, upload, salts, preview, engines).
- [ ] (Этап 10) `node_modules`, `.env`, `.tmp` не в индексе; решение по ротации секретов принято.

---

*Конец документа. Основание: аудит от 2026-12-01 по коммиту `f6f1716` (lapytko/bogatko-lida) и `47c57df` (maltode/chernovik). Динамические проверки выполнены на копии закоммиченной БД; живая база и браузерный Admin UI не затрагивались.*
