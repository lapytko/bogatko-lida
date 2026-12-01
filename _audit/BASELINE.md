# BASELINE — Этап 0

| | |
|---|---|
| **Дата** | 2026-12-01 (UTC) |
| **Проект** | bogatko-lida |
| **Git HEAD** | `f6f1716c527ecad2322cf2fd6a271dd0283b89aa` («strapi implement») |
| **Node** | v24.15.0 |
| **Strapi** | 5.64.0 |
| **БД (dev)** | SQLite `backend/.tmp/data.db` (DATABASE_CLIENT=sqlite, DATABASE_FILENAME=.tmp/data.db) |
| **SHA-256 основной БД** | `2a69b9a57dd5e25f89443d20d4c9ed18dcda1a9d8b4dbb4e2b34e0eea8fb954a` |
| **Бэкап** | `_audit/backups/2026-12-01T03-22-34-711Z/` (data.db + uploads/ + SHA256.txt) |
| **Копия для экспериментов** | `_audit/work/data.copy.db` |
| **Снимки API** | `_audit/baseline/api/*.json` (8 файлов, все HTTP 200) |

## Расхождения с описанием аудита

1. **Версия Node**: аудит выполнялся на Node 22.23.5, текущая среда — Node 24.15.0 (входит в диапазон `>=22 <=26`, поддерживается Strapi 5.64.0). На выводы не влияет.
2. **Счётчики БД** (снимок из коммита `f6f1716`, динамически подтверждён на копии):
   - `faqs`: 8 строк, 7 published + 1 draft, 7 document_id. Это 6 сидированных FAQ + тестовая запись владельца (documentId `phemzto3jy4kz0z9tp3181r1`, draft id 9 + published id 10). Аудит описывал «31 сидированный документ + 1 ручной» — фактически 32 document_id с учётом тестовой FAQ.
   - `homepage`: 1 published, 0 draft; `site_settings`: 1 published, 0 draft.
   - `services`: 6 published; `portfolio_works`: 5; `gallery_images`: 5; `reviews`: 4; `training_courses`: 3.
   - Итого сидированных коллекций: 6+5+5+4+3+6 = 29 + 2 single = 31; + тестовая FAQ = 32 документа. Draft-строки есть только у тестовой FAQ.
3. **`files` vs uploads**: в таблице `files` 25 записей, на диске 123 файла (25 загруженных + их производные форматы). Совпадает с описанием «25 загруженных изображений».
4. **`backend/build/`** — новый каталог, созданный `strapi build` на этапе 0 (артефакт сборки, не в git, подлежит gitignore на этапе 10).
5. Дубликаты медиа-связей: 16 групп (аудит упоминал «по две строки на поле» — подтверждено).
6. `homepage_cmps` NULL `component_type`: id 28 (field `sectionTitles`), id 29 (field `seo`) — подтверждено.
7. Пустые `*_cmps`: `components_shared_contacts_cmps` — 0 строк (подтверждено, ISS-04).
8. Осиротевшие компоненты: `components_shared_contacts` [4], `components_shared_coordinates` [1], `components_shared_features` [13–24], `components_shared_hero_buttons` [7–12], `components_shared_program_items` [12–22], `components_shared_seos` [7] (подтверждено, ISS-16).

## Счётчики БД (read-only, копия)

| Таблица | Всего | Draft (published_at NULL) | Published | document_id |
|---|---|---|---|---|
| homepage | 1 | 0 | 1 | 1 |
| site_settings | 1 | 0 | 1 | 1 |
| services | 6 | 0 | 6 | 6 |
| portfolio_works | 5 | 0 | 5 | 5 |
| gallery_images | 5 | 0 | 5 | 5 |
| reviews | 4 | 0 | 4 | 4 |
| training_courses | 3 | 0 | 3 | 3 |
| faqs | 8 | 1 | 7 | 7 |

## Снимки API (все 200)

| Endpoint | Записей |
|---|---|
| /homepage | 1 (single) |
| /site-setting | 1 (single) |
| /services | 6 |
| /portfolio-works | 5 |
| /gallery-images | 5 |
| /reviews | 4 |
| /training-courses | 3 |
| /faqs | 7 |

## Проверка восстановимости

- `restore-test` (открытие бэкапа read-only): счётчики совпадают с BASELINE — **OK**.
- SHA-256 основной БД до и после этапа — **совпадают** (файл не изменён).

## Состояние процессов

- Strapi на копии БД запущен на порту 1399 (для этапа 1). Основная БД не запускалась.
- Frontend не запускался (этап 0 не требует).

## Команда отката

Скопировать `_audit/backups/2026-12-01T03-22-34-711Z/data.db` → `backend/.tmp/data.db` и `_audit/backups/.../uploads/*` → `backend/public/uploads/` (Strapi должен быть остановлен).