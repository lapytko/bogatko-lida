# Orphans — осиротевшие компоненты (отчёт, НЕ удалять)

По audited/БД на 2026-12-01. Осиротевшие строки `components_shared_*` (не упомянуты ни в одной `*_cmps`). Большинство — это component-строки draft-версий, созданных при восстановлении draft (этап 1), и старые мусорные строки. **Ничего не удаляется** (решение аудита: задокументировать как долг).

| Таблица | Orphan id |
|---|---|
| components_shared_seos | 8–11 |
| components_shared_program_items | 12–33 |
| components_shared_hero_buttons | 7–10, 13–16 |
| components_shared_features | 13–18, 25–36 |
| components_shared_coordinates | 1 |
| components_shared_contacts | 6, 7 |

Примечание: часть «сирот» — это новые draft-компоненты (после этапа 1), которые связаны с draft-сущностями через `*_cmps` с другим `component_type`-суффиксом; эвристика suffix-поиска их не всегда ловит. Реального вреда для Edit View и публичного API они не несут (проверено: API отдаёт корректные данные). Подлежат возможной очистке отдельной задачей после стабилизации.

## Дубли медиа-связей (известный долг, НЕ удалять)

16 групп дублей в `files_related_mph` (по 2 строки на `file_id`+`related_id`+`field` у service.image и portfolio-work.beforeImage/afterImage). Проверено: публичный REST отдаёт **по одному** файлу на поле (Strapi дедуплицирует join) — влияния нет. Не применяем DELETE, документируем как долг.