import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { TodoBuilder } from '../../api/builders/TodoBuilder.js';

test.describe('PUT /todos/:id', () => {
    test('PUT /todos/:id полностью обновляет todo со статусом 200 @put', { tag: '@put' }, async ({ api }) => {
        const created = await api.todos.create(new TodoBuilder().withTitle('до обновления').build());
        const { id } = await created.json();

        const payload = new TodoBuilder().withTitle('после полного обновления').withDoneStatus(true).withDescription('обновлённое описание').build();
        const response = await api.todos.update(id, payload);

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.title).toBe('после полного обновления');
        expect(body.doneStatus).toBe(true);
        expect(body.description).toBe('обновлённое описание');
        expect(body.id).toBe(id);
    });

    test('PUT /todos/:id возвращает 400, если title отсутствует @put', { tag: '@put' }, async ({ api }) => {
        const created = await api.todos.create(new TodoBuilder().withTitle('нужен заголовок').build());
        const { id } = await created.json();

        const response = await api.todos.update(id, { doneStatus: true });

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('title');
    });

    test('PUT /todos/:id возвращает 400, если todo не существует @put', { tag: '@put' }, async ({ api }) => {
        const response = await api.todos.update(999999, { title: 'нет такого todo' });

        expect(response.status()).toBe(400);
        const body = await response.json();
        expect(body.errorMessages[0]).toContain('Cannot create todo with PUT');
    });
});
