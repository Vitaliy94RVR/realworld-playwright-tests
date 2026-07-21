import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { TodoBuilder } from '../../api/builders/TodoBuilder.js';

test.describe('PATCH и прочие проверки методов/статус-кодов', () => {
    test('PATCH /todos/:id не поддерживается и возвращает 405 @patch', { tag: '@patch' }, async ({ api }) => {
        const created = await api.todos.create(new TodoBuilder().withTitle('цель для patch').build());
        const { id } = await created.json();

        const response = await api.todos.patch(id, { title: 'изменённый заголовок' });

        expect(response.status()).toBe(405);
        expect(response.headers()['content-type']).toContain('text/plain');
    });

    test('OPTIONS /todos перечисляет разрешённые методы в заголовке Allow @options', { tag: '@options' }, async ({ api }) => {
        const response = await api.todos.options('/todos');

        expect(response.status()).toBe(200);
        const allowHeader = response.headers()['allow'];
        expect(allowHeader).toContain('GET');
        expect(allowHeader).toContain('POST');
    });
});
