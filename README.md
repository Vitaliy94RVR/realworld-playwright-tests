# Диплом — UI + API Test Automation Framework (Playwright)

Масштабируемый фреймворк для функционального UI- и API-тестирования веб-приложения [RealWorld demo](https://demo.realworld.show/) и публичного API [Restful-booker](https://restful-booker.herokuapp.com/), построенный на Playwright Test Runner.

## Стек технологий

- **Playwright Test** (`@playwright/test`)
- **@faker-js/faker** — генерация тестовых данных (используется только внутри Builder'ов)
- **dotenv** — конфигурация через `.env`
- **Node.js (ESM)**

## Архитектура и паттерны

### 1. Page Object Model — `ui/pages/*.js`
Каждая страница инкапсулирует свои локаторы и элементарные действия. Локаторы — приоритетно `getByRole`/`getByPlaceholder`, CSS используется только там, где нет иного надёжного способа (например, заголовок статьи `.article-page h1`).

### 2. Builder — `ui/builders/*.js`, `api/builders/*.js`
Вся генерация тестовых данных (faker) происходит **только** внутри билдеров с fluent-интерфейсом:

```js
const article = new ArticleBuilder().withTitle('my title').build();
const booking = new BookingBuilder().withTotalPrice(500).build();
```

### 3. Facade (через фикстуры) — `ui/facades/*.js`, `api/fixtures/api.fixtures.js`
Фасад — это **реестр Page Object'ов (или контроллеров) плюс, опционально, один метод**, который координирует то, чего сами Page Object'ы/контроллеры поодиночке не умеют (например, `ApiFacade.authenticate()` передаёт токен из `AuthController` в `BookingController`; `ArticleFacade.publishArticle()` скрывает переход на страницу редактора и заполнение формы, возвращая другой Page Object — `ArticlePage`, к которому у теста иначе не было бы доступа).

Фасад **не** склеивает несколько самостоятельных бизнес-действий в один метод (нет `publishAndDeleteArticle`, `publishAndEditTitle` и т.п.) — такая склейка Arrange и Act лишила бы тест доступа к промежуточному состоянию. Композиция шагов сценария — ответственность теста, который обращается к Page Object'ам через публичные свойства фасада (`ui.articles.articlePage`, `ui.articles.editorPage`):

```js
test('Пользователь может удалить свою статью', async ({ ui, registeredUser, page }) => {
  const article = new ArticleBuilder().build();

  // Arrange: статья опубликована — промежуточное состояние доступно тесту.
  const articlePage = await ui.articles.publishArticle(article);
  await expect(articlePage.title).toHaveText(article.title);

  // Act: удаление.
  await articlePage.delete();

  await expect(page).toHaveURL(BASE_URL);
});
```

Фасады никогда не создаются в тестах вручную (`new Facade(...)`) — только через фикстуру. Фасады и Page Object'ы никогда не содержат `expect(...)` — вся проверка бизнес-логики находится в тестах.

## Структура проекта

Каждая папка-слой (`pages/`, `builders/`, `facades/`, `fixtures/`, `controllers/`, `constants/` — и в `ui/`, и в `api/`) имеет собственный `index.js` (barrel). Правило единое для всего проекта: **вход в папку — только через `index.js`, импорт без указания конкретного файла** (`from '../builders'`, а не `from '../builders/ArticleBuilder.js'`). Единственное исключение — импорты между соседними файлами *внутри одной и той же* папки (например, `UiFacade.js` импортирует `AuthFacade.js` напрямую, а не через свой же `index.js`, чтобы не создавать циклическую зависимость) — там путь указывается с расширением `.js`, как того требует ESM Node.js.

```
ui/
  pages/        # Page Object Model — по одному файлу на страницу + index.js (barrel)
  builders/     # Builder — UserBuilder, ArticleBuilder, CommentBuilder, ProfileBuilder + index.js
  facades/      # Facade — AuthFacade, ArticleFacade, ProfileFacade, общий UiFacade + index.js
  fixtures/     # фикстура Playwright с готовым UiFacade и зарегистрированным пользователем + index.js
  constants/    # базовые константы (baseURL, роуты)

api/
  builders/     # Builder — BookingBuilder + index.js
  controllers/  # Controller — AuthController, BookingController + index.js
  fixtures/     # Facade — ApiFacade с готовой auth-сессией (токен для update/delete) + index.js
  constants/    # базовые константы API (эндпоинты, креды) + index.js

tests/
  ui/
    article.spec.js   # 4 UI-теста (создание, удаление, редактирование, комментарий)
    profile.spec.js   # 1 UI-тест (обновление bio)
  api/
    get-booking.spec.js     # 2 GET-теста
    post-booking.spec.js    # 1 POST-тест
    put-booking.spec.js     # 1 PUT-тест
    delete-booking.spec.js  # 1 DELETE-тест
```

Итого: **5 UI-тестов** + **5 API-тестов** = 10 тестов.

## Установка

```bash
npm install
npx playwright install
```

Скопируйте `.env.example` в `.env` и при необходимости измените значения:

```bash
cp .env.example .env
```

```
UI_BASE_URL=https://demo.realworld.show/
API_BASE_URL=https://restful-booker.herokuapp.com
API_USERNAME=admin
API_PASSWORD=password123
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

> Секреты (токены, пароли) никогда не хранятся в коде — только в `.env`, который не коммитится в репозиторий. Учётные данные для `POST /auth` читаются из `API_USERNAME` / `API_PASSWORD`; в качестве fallback используются публичные демо-креды Restful-booker из его официальной документации, чтобы проект запускался без предварительной настройки.

## Запуск тестов

```bash
npx playwright test
```

Отдельно UI или API:

```bash
npm run test:ui
npm run test:api
```

По тегу HTTP-метода (для API-тестов):

```bash
npm run test:tag @get
npm run test:tag @post
```

В UI-режиме (Playwright UI mode):

```bash
npm run ui
```

Отчёт (стандартный HTML-репортер Playwright):

```bash
npm run report
```

## Allure-отчётность

Помимо стандартного HTML-репортера Playwright подключён `allure-playwright`. После каждого прогона тестов результаты сохраняются в папку `allure-results/`.

Сгенерировать и открыть HTML-отчёт Allure:

```bash
npm run allure:report
```

Либо по отдельности:

```bash
npm run allure:generate   # сгенерировать HTML-отчёт в allure-report/
npm run allure:open       # открыть уже сгенерированный отчёт в браузере
```

> Требуется установленный `allure-commandline` (устанавливается автоматически через `npx allure ...`, отдельная глобальная установка не нужна).

## Allure TestOps

Результаты прогонов дополнительно выгружаются в [Allure TestOps](https://allure.qa.guru/) (инстанс школы QA Guru) для централизованного анализа и истории прогонов.

**Проект в TestOps:** [allure.qa.guru/project/5318](https://allure.qa.guru/project/5318/)

### Как получить свои учётные данные для TestOps

1. Зайдите на https://allure.qa.guru/ и авторизуйтесь.
2. Токен: нажмите на аватар в правом верхнем углу → **Profile** → **API tokens** → **Create token**. Скопируйте токен сразу — он показывается один раз.
3. ID проекта: откройте свой проект в TestOps — число после `/project/` в адресной строке (например, `https://allure.qa.guru/project/5318` → ID = `5318`).
4. Впишите значения в `.env`:
   ```
   ALLURE_ENDPOINT=https://allure.qa.guru
   ALLURE_PROJECT_ID=5318
   ALLURE_TOKEN=<ваш токен>
   ```

### Локальная выгрузка результатов

```bash
npx playwright test        # прогнать тесты, результаты появятся в allure-results/
npm run allure:upload      # выгрузить allure-results/ в Allure TestOps
```

Скрипт [`scripts/allure-upload.sh`](scripts/allure-upload.sh:1) при необходимости сам скачивает бинарь `allurectl` (официальный CLI Allure TestOps) под вашу ОС и архитектуру и загружает результаты в проект, используя переменные из `.env`.

### Пример прогона в TestOps

Подтверждённый успешный прогон (10/10 тестов, 5 UI + 5 API, все passed): [allure.qa.guru/launch/55145](https://allure.qa.guru/launch/55145)

![Прогон тестов в Allure TestOps](docs/screenshots/testops.png)

## Уведомления в Telegram

Кастомный репортер [`reporters/TelegramReporter.js`](reporters/TelegramReporter.js:1) подключён в [`playwright.config.js`](playwright.config.js:1) и после завершения прогона отправляет в Telegram сводку: общий статус, длительность прогона и количество тестов по статусам (passed/flaky/failed/skipped).

Чтобы включить уведомления, заполните в `.env`:

```
TELEGRAM_BOT_TOKEN=123456:AAExampleTokenFromBotFather
TELEGRAM_CHAT_ID=123456789
```

Как получить эти значения:
1. Создайте бота через [@BotFather](https://t.me/BotFather) в Telegram командой `/newbot` — получите `TELEGRAM_BOT_TOKEN`.
2. Напишите новому боту любое сообщение, затем откройте `https://api.telegram.org/bot<TOKEN>/getUpdates` и найдите `chat.id` в ответе — это `TELEGRAM_CHAT_ID`.

Если переменные не заданы, репортер молча пропускает отправку — прогон тестов при этом не ломается.

Пример реального уведомления после успешного прогона:

![Пример Telegram-уведомления](docs/screenshots/telegram.png)

```
✅ Прогон тестов завершён

Статус: passed
Длительность: 17.2 сек

✅ Passed: 10
⚠️ Flaky: 0
❌ Failed: 0
⏭️ Skipped: 0
```

## CI/CD (GitHub Actions)

Тесты автоматически запускаются в GitHub Actions при каждом push в ветку `main`, а также можно запустить вручную (`workflow_dispatch`). Конфигурация: [`.github/workflows/tests.yml`](.github/workflows/tests.yml:1).

Пайплайн выполняет:
1. Установку зависимостей и браузеров Playwright
2. Запуск `npx playwright test`
3. Выгрузку результатов в Allure TestOps через `allurectl`
4. Отправку Telegram-уведомления (репортер уже встроен в `playwright.config.js`)
5. Публикацию HTML-отчёта Playwright как артефакта job'а

**Ссылка на прогоны:** [Actions репозитория](https://github.com/Vitaliy94RVR/realworld-playwright-tests/actions)

### Настройка GitHub Secrets

Чтобы CI мог отправлять результаты в TestOps и Telegram, в репозитории (Settings → Secrets and variables → Actions → New repository secret) нужно добавить:

| Secret | Значение |
|---|---|
| `ALLURE_ENDPOINT` | `https://allure.qa.guru` |
| `ALLURE_PROJECT_ID` | ID вашего проекта в TestOps |
| `ALLURE_TOKEN` | API-токен из TestOps |
| `TELEGRAM_BOT_TOKEN` | токен бота из `@BotFather` |
| `TELEGRAM_CHAT_ID` | ID чата для уведомлений |
| `API_USERNAME` | логин для `POST /auth` (опционально) |
| `API_PASSWORD` | пароль для `POST /auth` (опционально) |

## Конфигурация

`playwright.config.js` содержит два независимых проекта:

| Проект | testDir | baseURL |
|--------|---------|---------|
| `ui`  | `./tests/ui`  | `UI_BASE_URL` (по умолчанию `https://demo.realworld.show/`) |
| `api` | `./tests/api` | `API_BASE_URL` (по умолчанию `https://restful-booker.herokuapp.com`) |

Ожидания реализованы только через встроенные механизмы Playwright (`toBeVisible`, `toHaveURL`, `toHaveValue`, `waitForURL` и т.д.) — `page.waitForTimeout` не используется.

> Примечание: для загрузки ESM-конфигурации Playwright требуется Node.js версии 18.19+ (рекомендуется 20+).

> Примечание: тесты запускаются с `workers: 1` — demo-сайт RealWorld ограничивает частоту регистрации новых пользователей, поэтому UI-тесты выполняются последовательно для стабильности.
