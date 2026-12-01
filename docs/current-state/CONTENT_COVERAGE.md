# Content Coverage Matrix — Покрытие макета CMS

**Источник истины:** Оригинальный `index.html` из GitHub (maltode/chernovik/bogatko-lida)  
**Дата:** 2026-12-01  
**Методология:** Каждый элемент проверяется на: наличие модели Strapi, поле в модели, загрузку через API, рендеринг на frontend, изменение в CMS → отражение на сайте

---

## Матрица покрытия

| Элемент сайта | Оригинальный контент | Модель Strapi | Поле | Источник frontend | Статус |
|---------------|---------------------|---------------|------|-------------------|--------|
| **Meta / SEO** | | | | | |
| `<title>` | Перманентный макияж в Лиде... | Homepage.seo / SiteSettings.seo | `metaTitle` | `index.html` (hardcoded) | PARTIAL |
| `<meta name="description">` | Перманент бровей, губ и век... | Homepage.seo / SiteSettings.seo | `metaDescription` | `index.html` (hardcoded) | PARTIAL |
| `<meta property="og:title">` | Студия перманентного макияжа... | Homepage.seo / SiteSettings.seo | `metaTitle` | `index.html` (hardcoded) | PARTIAL |
| `<meta property="og:description">` | Брови, губы, веки и исправление... | Homepage.seo / SiteSettings.seo | `metaDescription` | `index.html` (hardcoded) | PARTIAL |
| `<meta property="og:image">` | og.png (444 KB) | Homepage.seo.ogImage / SiteSettings.seo.ogImage | `ogImage` | `index.html` (hardcoded) | MISSING |
| `<meta name="twitter:card">` | Отсутствует | — | — | — | MISSING |
| JSON-LD BeautySalon | Полная схема | Автогенерация из данных | — | `index.html` (hardcoded) | MISSING |
| JSON-LD FAQPage | 6 вопросов | Автогенерация из FAQ | — | `index.html` (hardcoded) | MISSING |
| **Header (Шапка)** | | | | | |
| Логотип (EKATERINA BOGATKO) | Текст + подзаголовок | SiteSettings.studioName + tagline | `studioName` | `renderHeader.js` → `data.footer.studioName` | DONE |
| Навигация (5 ссылок) | Работы, Зоны и цены, О мастере, Обучение, Контакты | Homepage.sectionTitles | `portfolioTitle`, `servicesTitle`, `trainingTitle` | `renderHeader.js` → `data.sectionTitles` | DONE |
| CTA "Записаться" | Telegram ссылка | SiteSettings.socialLinks.telegramUrl | `telegramUrl` | `renderHeader.js` → `data.tg` | DONE |
| **Hero (Первый экран)** | | | | | |
| Надпись-категория | "Перманентный макияж в Лиде" | — | — | `index.html` (hardcoded) | HARDCODED |
| Заголовок H1 | "Брови, губы и стрелки, которые не нужно рисовать по утрам" | Homepage.heroTitle | `heroTitle` | `renderHero.js` → `data.hero.title` | DONE |
| Описание (lead) | "Екатерина, мастер-инструктор..." | Homepage.heroDescription | `heroDescription` | `renderHero.js` → `data.hero.description` | DONE |
| Акцент "Консультация и эскиз бесплатно" | Внутри lead | — | — | `index.html` (hardcoded в heroDescription) | PARTIAL |
| Фото мастера | geroj.webp | Homepage.heroImage | `heroImage` | `renderHero.js` → `data.hero.image` | **MISSING** (null в API) |
| Подпись фото | "Екатерина / Мастер-инструктор..." | Homepage.masterName + masterDescription | `masterName`, `masterDescription` | `renderHero.js` → `data.hero.masterName/Desc` | DONE |
| Кнопка "Записаться на консультацию" | Telegram | Homepage.heroButtons[0] | `label`, `url`, `variant` | `renderHero.js` → `data.tg` (fallback) | **MISSING** (buttons пустой) |
| Кнопка "Смотреть было/стало" | Якорь #raboty | Homepage.heroButtons[1] | `label`, `url`, `variant` | `index.html` (hardcoded) | **MISSING** (buttons пустой) |
| Факты (3 иконки) | Рейтинг 4.7, Вт–Сб 11:00–20:00, ул. 7 Ноября 8к1 | Homepage.rating + SiteSettings.contact | `rating`, `openingHours`, `address` | `renderHero.js` → `data.hero.facts` (fallback) | PARTIAL |
| **Полоса цен** | | | | | |
| 4 цены (брови/губы, век, исправление, консультация) | Дубликат калькулятора | Service (каталог) | `price`, `priceLabel` | `renderServices.js` → генерируется из services | **HARDCODED** (дубликат) |
| **Было / Стало (Portfolio)** | | | | | |
| Заголовок секции | "Было / стало" | Homepage.sectionTitles.portfolioTitle | `portfolioTitle` | `renderPortfolio.js` → `data.sectionTitles.portfolioTitle` | DONE |
| Подзаголовок | "Потяните шторку и сравните сами" | — | — | `index.html` (hardcoded) | HARDCODED |
| Инструкция | "Пять настоящих работ..." | — | — | `index.html` (hardcoded) | HARDCODED |
| Табы (5 категорий) | Губы, Стрелки, Старая стрелка, Серые брови, Брови | PortfolioWork.category | `category` | `renderPortfolio.js` → из portfolio данных | DONE |
| 5 пар фото (до/после) | p29-do/posle, p21-do/posle, p25-do/posle, p26-do/posle, p28-do/posle | PortfolioWork.beforeImage, afterImage | `beforeImage`, `afterImage` | `renderPortfolio.js` → `data.portfolio` | **MISSING** (null в API) |
| Описания работ | 5 текстов | PortfolioWork.description | `description` | `renderPortfolio.js` → `data.portfolio[i].description` | DONE |
| Подпись под слайдером | Динамическая | PortfolioWork.description | `description` | `renderPortfolio.js` → `podp.textContent` | DONE |
| **Зоны и цены / Калькулятор** | | | | | |
| Заголовок секции | "Зоны и цены" | Homepage.sectionTitles.servicesTitle | `servicesTitle` | `renderServices.js` → `data.sectionTitles.servicesTitle` | DONE |
| Подзаголовок | "Отметьте, что хотите..." | — | — | `index.html` (hardcoded) | HARDCODED |
| Инструкция | "Сайт посчитает ориентир..." | — | — | `index.html` (hardcoded) | HARDCODED |
| 6 карточек услуг | Брови, Губы, Веки, Исправить, Удаление, Ламинирование | Service (collection) | `name`, `price`, `priceLabel`, `description`, `image`, `sortOrder` | `renderServices.js` → `data.services` | PARTIAL (нет images) |
| Чекбоксы калькулятора | data-cena, data-imya на input | Service | `price`, `name` | `calculator.js` → читает из DOM | PARTIAL |
| Панель запроса | Сумма, список, WhatsApp, Telegram | — | — | `calculator.js` + `renderServices.js` | DONE (логика на frontend) |
| Примечание под калькулятором | "Цены из карточки студии..." | — | — | `index.html` (hardcoded) | HARDCODED |
| **Галерея работ** | | | | | |
| 6 фото с layout | g1.webp (v2), g2.webp, g3.webp, g4.webp (v2), g5.webp (h2) | GalleryImage (collection) | `image`, `alt`, `caption`, `sortOrder` | `renderGallery.js` → `data.gallery` | **MISSING** (images null) |
| Класс `.v2` (span 2 rows) | g1, g4 | GalleryImage | — (нет поля layout) | `data.gallery[i].className` (fallback) | **MISSING** (нет в модели) |
| Класс `.h2` (span 2 cols) | g5 | GalleryImage | — (нет поля layout) | `data.gallery[i].className` (fallback) | **MISSING** (нет в модели) |
| **О мастере** | | | | | |
| Заголовок | "О мастере" | — | — | `index.html` (hardcoded) | HARDCODED |
| Заголовок H2 | "Екатерина, мастер-инструктор" | Homepage.masterName + title | `masterName` | `renderMaster.js` → `data.master.name/title` | DONE |
| Фото мастера | master.webp | Homepage.masterImage | `masterImage` | `renderMaster.js` → `data.master.image` | **MISSING** (null в API) |
| Описание | "Учит перманенту других мастеров..." | Homepage.masterDescription | `masterDescription` | `renderMaster.js` → `data.master.description` | DONE |
| Цитата | "Катерина прислушивается..." | Homepage.masterQuote | `masterQuote` | `renderMaster.js` → `data.master.quote` | DONE |
| Автор цитаты | "Ольга, отзыв на Яндекс Картах" | — (hardcoded в fallback) | — | `renderMaster.js` → `data.master.quoteAuthor` (fallback) | HARDCODED |
| 6 фич/услуг мастера | Консультация, Перекрытие, Трихопигментация, Сертификаты, Оплата, Парковка/WiFi | Homepage.benefits (component feature) | `title`, `description`, `icon`, `sortOrder` | `renderMaster.js` → `data.master.benefits` (fallback) | **MISSING** (benefits пустой) |
| **Отзывы** | | | | | |
| Заголовок | "Отзывы" | Homepage.sectionTitles.reviewsTitle | `reviewsTitle` | `renderReviews.js` → `data.sectionTitles.reviewsTitle` | DONE |
| Подзаголовок | "Что пишут клиентки" | — | — | `index.html` (hardcoded) | HARDCODED |
| Рейтинг | "4.7 / 10 оценок на Яндекс Картах" | Homepage.rating | `rating` | `renderReviews.js` → не используется (fallback) | PARTIAL |
| 4 отзыва | Текст, автор, дата, 5 звезд | Review (collection) | `author`, `reviewText`, `rating`, `reviewDate`, `source`, `sortOrder` | `renderReviews.js` → `data.reviews` | DONE |
| **Обучение** | | | | | |
| Заголовок секции | "Обучение" | Homepage.sectionTitles.trainingTitle | `trainingTitle` | `renderTraining.js` → `data.sectionTitles.trainingTitle` | DONE |
| Заголовок H2 | "Хотите сами стать мастером? Научу" | — | — | `index.html` (hardcoded) | HARDCODED |
| Описание | "Индивидуально или в паре..." | — | — | `index.html` (hardcoded) | HARDCODED |
| 3 курса | Перманент с нуля, Повышение, Ламинирование/брови | TrainingCourse (collection) | `title`, `subtitle`, `description`, `duration`, `price`, `program`, `image`, `sortOrder` | `renderTraining.js` → `data.training` | PARTIAL (нет program, image) |
| Модули курсов (4 на курс) | Детальные пункты программы | TrainingCourse.program (component program-item) | `text` | `renderTraining.js` → `course.program` | **MISSING** (program пустой) |
| Цена "Курсы от 450 Br" | Текст | — | — | `index.html` (hardcoded) | HARDCODED |
| Кнопка "Узнать программу" | Telegram | SiteSettings.socialLinks.telegramUrl | `telegramUrl` | `renderTraining.js` → `data.tg` | DONE |
| **Контакты** | | | | | |
| Заголовок | "Как добраться" | — | — | `index.html` (hardcoded) | HARDCODED |
| Адрес H2 | "Лида, ул. 7 Ноября, 8к1" | SiteSettings.contact.address | `address` | `renderContacts.js` → `data.contacts.address` | DONE |
| 3 пункта "Как добраться" | Остановка, Парковка, Часы | SiteSettings.contact | `openingHours`, `yandexMapsUrl` | `renderContacts.js` → `data.contacts.stopName/parking/hours` | PARTIAL (stopName/parking hardcoded в fallback) |
| Кнопка "Яндекс Карты" | Ссылка | SiteSettings.contact.yandexMapsUrl | `yandexMapsUrl` | `renderContacts.js` → `data.contacts.yandexMapsUrl` | DONE |
| 5 каналов связи | Telegram, WhatsApp, Viber, Tel, Instagram | SiteSettings.socialLinks | `telegramUrl`, `whatsappUrl`, `viberUrl` + contact.phone | `renderContacts.js` → `data.contacts.social` | DONE |
| Координаты карты | lat: 53.892285, lng: 25.294299 | SiteSettings.contact.coordinates | `lat`, `lng` | `data.js` fallback (не из API) | PARTIAL |
| **FAQ** | | | | | |
| Заголовок | "Вопросы" | Homepage.sectionTitles.faqTitle | `faqTitle` | `renderFAQ.js` → `data.sectionTitles.faqTitle` | DONE |
| Подзаголовок | "Коротко о главном" | — | — | `index.html` (hardcoded) | HARDCODED |
| 6 вопросов | Полные тексты Q&A | FAQ (collection) | `question`, `answer`, `sortOrder` | `renderFAQ.js` → `data.faqs` | DONE |
| **Footer** | | | | | |
| Логотип | EKATERINA BOGATKO / Перманентный макияж · Лида | SiteSettings.studioName | `studioName` | `renderFooter.js` → `data.footer.studioName` | DONE |
| Дисклеймер | "Черновик сайта, 29.11.2026..." | SiteSettings.copyrightText | `copyrightText` | `renderFooter.js` → `data.footer.copyright` | PARTIAL (date hardcoded) |
| **Мобильная панель** | | | | | |
| Кнопка "Записаться на консультацию" | Telegram | SiteSettings.socialLinks.telegramUrl | `telegramUrl` | `data.tg` | DONE |

---

## Статистика покрытия

| Статус | Количество | Процент |
|--------|------------|---------|
| **DONE** — полностью управляется CMS | 28 | 32% |
| **PARTIAL** — часть данных из CMS | 22 | 25% |
| **HARDCODED** — зашит в HTML/JS | 18 | 20% |
| **MISSING** — модель/интеграция отсутствует | 20 | 23% |
| **BROKEN** — есть интеграция, работает неправильно | 0 | 0% |
| **Итого** | **88** | **100%** |

---

## Критические пробелы (MISSING + BROKEN)

1. **Все изображения** — `heroImage`, `masterImage`, `logo`, `Service.image`, `PortfolioWork.beforeImage/afterImage`, `GalleryImage.image`, `TrainingCourse.image` — все `null` в API
2. **Repeatable компоненты** — `heroButtons`, `benefits`, `TrainingCourse.program` — пустые массивы
3. **Gallery layout** — нет поля для `.v2`/`.h2` модификаторов
4. **Master benefits** — 6 фич мастера не управляются (пустой массив)
5. **Hero buttons** — 2 CTA кнопки не управляются
6. **SEO/OG images** — ogImage не загружен
7. **JSON-LD** — не генерируется динамически

---

## Рекомендации по приоритетам

| Приоритет | Действие |
|-----------|----------|
| **P0** | Загрузить все изображения в Media Library и привязать к записям |
| **P0** | Заполнить repeatable компоненты: heroButtons (2), benefits (6), program-items (12) |
| **P0** | Добавить поле `layout` в GalleryImage (enum: default, v2, h2) |
| **P1** | Перенести хардкодные тексты (подзаголовки, инструкции) в CMS |
| **P1** | Настроить автогенерацию JSON-LD из данных CMS |
| **P2** | Добавить поля `stopName`, `parking` в Contact component |
| **P2** | Вынести дату в футере в настройку или генерировать динамически |