# Отчёт — Этап 1. Восстановление draft-версий

| | |
|---|---|
| **Дата** | 2026-12-01 |
| **Метод** | `strapi.documents(uid).update({ documentId, data: { <скалярное поле> } })` — создаёт draft-строку, не затрагивая published |
| **Скрипт** | `backend/scripts/maintenance/restore-drafts.js` (createStrapi + Document Service, без raw SQL) |
| **Бэкап перед основной БД** | `_audit/backups/2026-12-01T03-28-07-450Z/` (SHA-256 `2a69b9a5…`) |

## Выбранный метод и обоснование

Протестированы два метода на копии БД (HTTP CM API):
- `update` с тем же скалярным значением → draft-строка появилась, published не изменился, компоненты/медиа сохранены. **Выбран.**
- `discardDraft` — отбрасывает draft (не создаёт), поэтому не подходит для создания недостающего draft.

## Созданные draft-версии (основная БД)

| UID | documentId | Результат |
|---|---|---|
| api::homepage.homepage | nzzptbxokn1bc0p3wktyw0eh | создан |
| api::site-setting.site-setting | aksf6fbdg9hb62u3854dpq4u | создан |
| api::service.service | 6 документов | созданы |
| api::portfolio-work.portfolio-work | 5 документов | созданы |
| api::gallery-image.gallery-image | 5 документов | созданы |
| api::review.review | 4 документа | созданы |
| api::training-course.training-course | 3 документа | созданы |
| api::faq.faq | 6 сидированных | созданы |

Итого: **31 draft создан**, 1 пропущен (тестовая FAQ `phemzto3jy4kz0z9tp3181r1` уже имела draft), 0 отложенных.

## Проверки

- **SQL read-only (основная БД после)**: для каждой таблицы `drafts == pubs == docs` (homepage 1/1/1, services 6/6/6, portfolio 5/5/5, gallery 5/5/5, reviews 4/4/4, training 3/3/3, faqs 7/7/7, site_settings 1/1/1). ✓
- **CM API `?status=draft`** (копия): возвращает непустые данные для всех обработанных документов. ✓
- **Публичный REST**: счётчики неизменны (homepage 1, services 6, portfolio 5, gallery 5, reviews 4, training 3, faqs 7). ✓
- **Идемпотентность**: повторный `--apply` создаёт 0. ✓
- **Edit View (браузер, копия :1399)**: homepage и site-setting открываются с данными (hasData=true, скриншоты `_audit/stage1/ui-after/`). Коллекции подтверждены через CM API status=draft. Два 404 в консоли — безвредные (`/i18n/ai-localization-jobs/…` и `/content-manager/preview/url/…` — preview-конфиг, чинится на этапе 3). ✓

## Побочные эффекты

- `updatedAt` у published-строк мог измениться (Document Service update). Содержимое published не изменилось.
- SHA-256 основной БД изменился: `2a69b9a5…` → `88457f6a…` (ожидаемо — добавлены draft-строки).

## Команда отката

Остановить Strapi → скопировать `_audit/backups/2026-12-01T03-28-07-450Z/data.db` → `backend/.tmp/data.db`, `uploads/*` → `backend/public/uploads/`.