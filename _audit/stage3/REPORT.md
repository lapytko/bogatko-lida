# Отчёт — Этап 3. Конфигурация Strapi

| | |
|---|---|
| **Дата** | 2026-12-01 |
| **Изменённые файлы** | `backend/package.json`, `backend/config/middlewares.js`, `backend/config/plugins.js`, `backend/config/admin.js`, `backend/config/server.js` |

## Изменения

1. **engines** (`package.json`): `>=18.17.0 <=20.x.x` → `>=22.0.0 <=26.x.x` (требование Strapi 5.64.0).
2. **CORS** (`middlewares.js`): убран неподдерживаемый `enabled`; origin формируется из `FRONTEND_URL` + `CORS_ORIGINS` (через запятую) с localhost-значениями по умолчанию; methods/headers/keepHeaderOnError сохранены.
3. **Upload** (`plugins.js`): `sizeLimit` перенесён из `providerOptions` в `config` верхнего уровня (10 МБ, согласовано с `formidable.maxFileSize`).
4. **admin.js**: добавлены `apiToken.salt` (env `API_TOKEN_SALT`) и `transfer.token.salt` (env `TRANSFER_TOKEN_SALT`); `preview` переведён на поддерживаемый формат Strapi 5 — `config.allowedOrigins` + `config.handler(uid, {documentId, locale, status})` (для homepage/site-setting возвращает `${FRONTEND_URL}/`, иначе undefined).
5. **server.js**: удалён дублирующий блок `admin.*` (значения читаются из `admin.js`).

## Проверки

- Лог старта (`_audit/stage3/startup-after.log`): предупреждения cors/upload/salts **отсутствуют**. Остаётся только dev-only info про `sendmail` email provider (не в списке аудита, не ошибка).
- Все 8 API-эндпоинтов → 200.
- CORS: запрос с `Origin: http://localhost:3000` → `Access-Control-Allow-Origin: http://localhost:3000`. ✓
- Админка открывается (Strapi started successfully).

## Не менялось

- Схемы, роуты, права, зависимости, lock-файлы, значения секретов в `.env`.
- Поведение CORS для разрешённых origin сохранено.

## Откат

`git checkout -- backend/package.json backend/config/*.js` (изменения только в этих файлах).