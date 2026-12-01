# Legacy DB scripts — опасные скрипты (карантин)

Эти скрипты пишут в SQLite-БД **напрямую** (raw SQL / better-sqlite3), в обход Strapi 5 Document Service. Они могут удалять/дублировать контент, ломать draft/published-пары и связи компонентов. **Не запускать.**

Все они защищены guard-ом: без переменной окружения `ALLOW_LEGACY_DB_SCRIPTS=1` скрипт печатает предупреждение и завершается с кодом 1.

| Скрипт | Чем опасен |
|---|---|
| `backend/scripts/fix-all-data.js` | `DELETE FROM homepage`, `INSERT` в `*_cmps` и `files_related_mph`; строка ~249 удаляет FAQ по маске `%нннннн%` (тестовая запись владельца) |
| `backend/scripts/fix-edit-view.js` | прAVит таблицы напрямую, «чинит» Edit View в обход Document Service |
| `backend/clean-db.js` | `DELETE FROM` по всем контентным таблицам |
| `backend/scripts/link-media-db.js` | `INSERT` в `files_related_mph` напрямую (создаёт дубли связей) |
| `backend/scripts/seed-all.js` | сидирование через `strapi.db.query` в обход Document Service |
| `e2e/scripts/reset-db.js` | `DELETE FROM` по всем не-`strapi_` таблицам |
| `e2e/tests/fixtures.ts` → `DbHelper.resetDatabase()` | то же — `DELETE FROM` по всем таблицам |

## Безопасная альтернатива

- Создание/правка/публикация контента — только через **админку** или **Document Service API** (`strapi.documents(uid)`).
- Скрипты обслуживания — в `backend/scripts/maintenance/` (Document Service, без raw SQL):
  - `restore-drafts.js` — создание полных draft-версий;
  - `fix-component-links.js` — связь `contact.coordinates`, пересохранение homepage;
  - `clean-null-cmps.js` — удаление NULL `component_type` дублей (только точные дубликаты).
- Бэкап/восстановление БД — копированием файла `backend/.tmp/data.db` (см. `_audit/BASELINE.md`), не `pg_dump`/`mysqldump`.

## Если скрипт действительно нужен

Запустить с `ALLOW_LEGACY_DB_SCRIPTS=1` **только** после бэкапа БД и на копии, с пониманием последствий.