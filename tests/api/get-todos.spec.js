import { test, expect } from '../../api/fixtures/api.fixtures.js';

test.describe('GET /todos и связанные эндпоинты', () => {
    test('GET /todos возвращает все todos в формате JSON по умолчанию @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getAll();

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body.todos)).toBe(true);
        expect(body.todos.length).toBeGreaterThan(0);
        expect(body.todos[0]).toHaveProperty('id');
        expect(body.todos[0]).toHaveProperty('title');
    });

    test('GET /todos возвращает Content-Type application/json при заголовке Accept=application/json @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getAll({ Accept: 'application/json' });

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');
    });

    test('GET /todos возвращает XML при заголовке Accept=application/xml @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getAll({ Accept: 'application/xml' });

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/xml');
        const text = await response.text();
        expect(text).toContain('<todos>');
    });

    test('GET /todos возвращает 406 для неподдерживаемого заголовка Accept @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getAll({ Accept: 'application/gzip' });

        expect(response.status()).toBe(406);
        expect(response.headers()['content-type']).not.toContain('application/gzip');
    });

    test('GET /todos/:id возвращает 404 для несуществующего id @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getById(999999);

        expect(response.status()).toBe(404);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('999999');
    });

    test('HEAD /todos возвращает заголовки со статусом 200 без тела ответа @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.head();

        expect(response.status()).toBe(200);
        expect(response.headers()['content-type']).toContain('application/json');
    });

    test('GET /challenges возвращает список challenge-заданий @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.challenger.getChallenges();

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body.challenges)).toBe(true);
        expect(body.challenges.length).toBeGreaterThan(0);
        expect(body.challenges[0]).toHaveProperty('name');
        expect(body.challenges[0]).toHaveProperty('status');
    });

    test('GET /heartbeat возвращает 204, подтверждая что сервер работает @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.heartbeat.get();

        expect(response.status()).toBe(204);
    });

    test('GET /todos возвращает todos с валидным булевым полем doneStatus @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.todos.getAll();

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(typeof body.todos[0].doneStatus).toBe('boolean');
    });
});
