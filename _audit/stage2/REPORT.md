# Отчёт — Этап 2. Целостность данных и карантин legacy-скриптов

| | |
|---|---|
| **Дата** | 2026-12-01 |
| **Бэкап перед основной БД** | `_audit/backups/2026-12-01T03-40-44-468Z/` (SHA-256 `88457f6a…`) |
| **Скрипты** | `backend/scripts/maintenance/{restore-drafts,clean-null-cmps,fix-component-links}.js` (Document Service / read-only SQL) |

## Выполненные операции (основная БД)

1. **Полные draft-версии** (`restore-drafts.js --apply`): 31 документов обновлены полными данными (все поля + компоненты), 1 пропущен (тестовая FAQ), 0 отложенных. Draft теперь содержит heroButtons/benefits/sectionTitles/seo (homepage), contact/socialLinks/seo (site-setting), image/program и т.д.
2. **NULL `component_type`** (`clean-null-cmps.js --apply`): удалены 2 строки `homepage_cmps` (id 28 `sectionTitles`, id 29 `seo`) — точные дубликаты валидных строк (id 30, 31). Проверка перед удалением: `hasValidDuplicate=true`. Сейчас NULL `component_type` = **0**.
3. **`contact.coordinates`** (`fix-component-links.js --apply`): связан (lat 53.892285, lng 25.294299), сохранены phone/address/openingHours/yandexMapsUrl/email. `components_shared_contacts_cmps` теперь 2 строки (draft+published). `homepage` пересохранён без ошибок.
4. **Дубли медиа-связей**: 16 групп; публичный REST отдаёт по одному файлу на поле → **влияния нет**, не удаляем (долг, см. orphans.md).
5. **Сироты**: задокументированы в `_audit/stage2/orphans.md`, не удаляются.
6. **Карантин legacy**: guard добавлен в `fix-all-data.js`, `fix-edit-view.js`, `clean-db.js`, `link-media-db.js`, `seed-all.js`, `e2e/scripts/reset-db.js`, `DbHelper.resetDatabase()`. Создан `backend/scripts/LEGACY_README.md`.

## Проверки

- SQL read-only (main): NULL `component_type` = 0; `contacts_cmps` = 2 (coordinates связан); homepage entity 8+9 оба с полными компонентами. ✓
- Guard: `node scripts/fix-all-data.js` → предупреждение + exit 1. ✓
- Публичный REST (копия): image/beforeImage/afterImage — по одному файлу. ✓
- Edit View homepage/site-setting — открывается с данными (проверено на копии этапом 1). ✓

## Известный долг

- 16 групп дублей `files_related_mph` (без влияния на API).
- Осиротевшие компоненты (частично draft-строки, без вреда).
- `components_shared_coordinates` id 1 (старый осиротевший, заменён id 2/3).

## Команда отката

Стоп Strapi → `_audit/backups/2026-12-01T03-40-44-468Z/data.db` → `backend/.tmp/data.db`, `uploads/*` → `backend/public/uploads/`.