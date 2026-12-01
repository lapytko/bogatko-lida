# Отчёт — Этап 5. Подключение render-модулей (P0)

| | |
|---|---|
| **Дата** | 2026-12-01 |
| **Изменённые файлы** | `app.js`, `beforeAfter.js`, `render*.js` (все 11), `safe.js` (новый), `index.html` (data-атрибуты .vkl + overlay) |

## Что сделано

1. **safe.js** (новый): `esc` (HTML-экранирование), `inline` (конвенция `[[…]]`→`<em>`, `**…**`→`<b>`), `rich` (richtext: HTML→санитайзер с allowlist p/br/b/strong/em/i/ul/ol/li/a[href http/https/tel/mailto]; иначе Markdown→HTML→санитайзер), `typo` (неразрывный пробел после коротких предлогов). Без новых npm-зависимостей.
2. **app.js**: вызывает рендереры по секциям, каждый в своём `try/catch` (`safe(name, fn)`); рендерер вызывается только при `status === 'ok'`; при `empty`/`error` DOM не трогается (остаётся статический HTML). Порядок: рендереры → `initObserver` → `initBeforeAfter` → `initCalculator`. Оверлей: показывается только если загрузка > 400 мс, скрывается в `finally` и принудительно через 3 с.
3. **renderHeader**: только логотип (studioName) + CTA (telegram); навигация оставлена статической (этап 7).
4. **renderServices**: значения через `esc`/`rich`; `.polosa` и h2 НЕ переписываются (этап 7); `.nadp` из sectionTitles если непусто.
5. **renderPortfolio**: одна вкладка на КАЖДУЮ работу (не по категории); подпись = tabLabel ?? (category если уникальна, иначе title); дублирующий обработчик кликов убран — остался один в `beforeAfter.js`.
6. **beforeAfter.js**: `works[]` из CMS (`data.portfolio`, status ok) или из `data-before/after/caption` статических кнопок; один обработчик кликов + drag.
7. **renderGallery**: класс раскладки из `layout` (tall→v2, wide→h2, default→без класса) с временным позиционным fallback (TODO stage 6).
8. **renderMaster/Reviews/Training/FAQ/Contacts/Footer**: `esc`/`rich`, год отзыва, handles соцсетей из CMS.
9. **index.html**: 5 кнопок `.vkl` получили `data-before/after/caption`; у `#loading-overlay` убран inline `display:flex`.

## Проверки (копия БД :1399, frontend :5173, Playwright)

- Все 8 источников `status: ok`; консоль без ошибок. ✓
- Секции: services 6, portfolioTabs **5** (было 3), gallery 5, reviews 4, training 3, faqs 7 (6 сидированных + тестовая FAQ владельца), contactsSocial 5. ✓
- Hero-картинка теперь из CMS (`/uploads/geroj_…webp`). ✓
- Оверлей скрыт (`display:none`). ✓
- Скриншот: `_audit/stage5/page.png`.

## Предупреждение пользователю

Тестовая FAQ «ннн…/яяя…» (documentId `phemzto3jy4kz0z9tp3181r1`) опубликована и **показывается на сайте** (faqs 7). По решению владельца — снять с публикации в конце (этап 9), не удалять.

## Осталось статикой (до этапов 6–7)

H1/lead/подпись героя, факты героя, ценовая полоса `.polosa`, h2/подзаголовки секций (кроме `.nadp`), навигация, список «Как добраться», «Курсы от N Br», теглайн футера — их CMS-источники появятся на этапах 6–7.

## Откат

`git checkout -- frontend/` (изменения только во frontend).