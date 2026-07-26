# API Challenges — Playwright Test Automation

Тестовый проект для позиции **Junior API Automation Engineer**, реализующий автоматизированное тестирование публичного API [apichallenges.eviltester.com](https://apichallenges.eviltester.com) с использованием Playwright Test Runner.


## Стек технологий

- **Playwright Test** (`@playwright/test`) — фреймворк для API-тестирования
- **@faker-js/faker** — генерация тестовых данных
- **Node.js (ESM)**

## Архитектура и паттерны

Проект построен на трёх ключевых паттернах:

### 1. Builder — `api/builders/TodoBuilder.js`
Отвечает за подготовку тестовых данных (валидных и невалидных) с помощью fluent-интерфейса:

```js
const payload = new TodoBuilder()
  .withTitle('buy milk')
  .withDoneStatus(true)
  .withTooLongDescription()
  .build();
```

### 2. Controller — `api/controllers/*.js`
Инкапсулирует все HTTP-запросы к конкретной группе эндпоинтов. Каждый эндпоинт вынесен в отдельный контроллер:
- `TodosController` — `/todos`, `/todos/:id`
- `ChallengerController` — `/challenger` (создание challenger-сессии)
- `ChallengesController` — `/challenges` (список challenge-заданий)
- `HeartbeatController` — `/heartbeat`

Контроллеры не знают о тестовом фреймворке — только о том, как правильно сформировать запрос (заголовки, метод, тело).

### 3. Facade (во фикстурах) — `api/fixtures/api.fixtures.js`
`ApiFacade` скрывает детали создания challenger-сессии (`X-CHALLENGER` заголовок) и предоставляет тестам единый объект `api` с готовыми контроллерами:

```js
test('...', async ({ api }) => {
  const response = await api.todos.getAll();
  const challenges = await api.challenges.getAll();
});
```

## Структура проекта

```
api/
  builders/         # Builder — подготовка данных
  controllers/       # Controller — работа с эндпоинтами (по одному файлу на эндпоинт)
  fixtures/           # Facade — фикстура Playwright с готовой сессией
  constants/         # базовые константы API
tests/
  api/
    get-todos.spec.js         # 9 GET-тестов
    post-todos.spec.js        # 13 POST-тестов
    put-todos.spec.js         # 3 PUT-теста
    delete-todos.spec.js      # 3 DELETE-теста
    patch-and-misc.spec.js    # 1 PATCH-тест, 1 OPTIONS-тест
```

Итого: **30 тестов**.

## Система тегов

Каждый тест помечен тегом соответствующего HTTP-метода через нативный механизм Playwright (`test(title, { tag: '@get' }, fn)`):

| Тег | Кол-во тестов | Требование |
|-----|---------------|------------|
| `@get`     | 9  | мин. 8  ✅ |
| `@post`    | 13 | мин. 13 ✅ |
| `@put`     | 3  | мин. 3  ✅ |
| `@patch`   | 1  | мин. 1  ✅ |
| `@delete`  | 3  | мин. 3  ✅ |
| `@options` | 1  | доп.    ✅ |

Запуск тестов по тегу через npm-скрипт:

```bash
npm run test:tag @post
npm run test:tag @get
```

Либо напрямую через Playwright:

```bash
npx playwright test --grep @post
```

## Валидация в каждом тесте

Каждый тест проверяет бизнес-логику ответа API — не только HTTP статус-код, но и значения конкретных полей в теле ответа (`title`, `description`, `doneStatus`, `id`, `errorMessages`, заголовки `Content-Type`/`Location`/`Allow` и т.д.).

## Запуск

```bash
npm install
npm test
```

Отчёт:

```bash
npm run report
```

> Примечание: для загрузки ESM-конфигурации Playwright требуется Node.js версии 18.19+ (рекомендуется 20+).
