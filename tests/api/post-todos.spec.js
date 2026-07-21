import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { TodoBuilder } from '../../api/builders/TodoBuilder.js';

test.describe('POST /todos и связанные эндпоинты', () => {
    test('POST /todos создаёт новый todo со статусом 201 @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withTitle('купить молоко').withDescription('в магазине').build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(body.title).toBe('купить молоко');
        expect(body.description).toBe('в магазине');
        expect(body).toHaveProperty('id');
        expect(response.headers()['location']).toContain(`todos/${body.id}`);
    });

    test('POST /todos создаёт todo без описания @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withTitle('без описания').withoutDescription().build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(body.title).toBe('без описания');
        expect(body.description).toBe('');
    });

    test('POST /todos возвращает 400, если doneStatus не булево значение @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withDoneStatus('not-a-boolean').build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('doneStatus');
    });

    test('POST /todos возвращает 400, если title длиннее 50 символов @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withTooLongTitle().build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('Maximum allowable length exceeded for title');
    });

    test('POST /todos возвращает 400, если description длиннее 200 символов @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withTooLongDescription().build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('Maximum allowable length exceeded for description');
    });

    test('POST /todos возвращает 201, если title и description на максимально допустимой длине @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withMaxAllowedContent().build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(body.title.length).toBe(50);
        expect(body.description.length).toBe(200);
    });

    test('POST /todos возвращает 413, если содержимое запроса слишком большое @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder()
            .withTitle('a'.repeat(50))
            .withDescription('b'.repeat(5000))
            .build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(413);
    });

    test('POST /todos возвращает 400, если передано неизвестное дополнительное поле @post', { tag: '@post' }, async ({ api }) => {
        const payload = new TodoBuilder().withExtraField('priority', 'high').build();

        const response = await api.todos.create(payload);

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('Could not find field');
    });

    test('POST /todos частично изменяет существующий todo со статусом 200 @post', { tag: '@post' }, async ({ api }) => {
        const created = await api.todos.create(new TodoBuilder().withTitle('исходный заголовок').build());
        const { id } = await created.json();

        const response = await api.todos.amend(id, { title: 'изменённый заголовок' });

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.title).toBe('изменённый заголовок');
        expect(body.id).toBe(id);
    });

    test('POST /todos/:id возвращает 404 при попытке изменить несуществующий todo @post', { tag: '@post' }, async ({ api }) => {
        const response = await api.todos.amend(999999, { title: 'ghost' });

        expect(response.status()).toBe(404);
    });

    test('POST /todos принимает XML content-type и возвращает XML-ответ @post', { tag: '@post' }, async ({ api }) => {
        const xmlBody = '<todo><title>xml todo</title><doneStatus>false</doneStatus><description>xml desc</description></todo>';

        const response = await api.todos.createRaw(xmlBody, {
            'Content-Type': 'application/xml',
            Accept: 'application/xml',
        });

        expect(response.status()).toBe(201);
        expect(response.headers()['content-type']).toContain('application/xml');
        const text = await response.text();
        expect(text).toContain('<title>xml todo</title>');
    });

    test('POST /todos возвращает 415 для неподдерживаемого content-type @post', { tag: '@post' }, async ({ api }) => {
        const response = await api.todos.createRaw('title=unsupported', {
            'Content-Type': 'application/unsupported-type',
        });

        expect(response.status()).toBe(415);
    });

    test('POST /todos возвращает 400 при превышении максимально допустимого количества todos @post', { tag: '@post' }, async ({ api }) => {
        let lastResponse;
        for (let i = 0; i < 25; i++) {
            lastResponse = await api.todos.create(new TodoBuilder().withTitle(`bulk todo ${i}`).build());
            if (lastResponse.status() === 400) break;
        }

        expect(lastResponse.status()).toBe(400);
        const body = await lastResponse.json();
        expect(body.errorMessages[0]).toContain('maximum limit of 20 reached');
    });
});
