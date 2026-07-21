import { test, expect } from "../../api/fixtures/api.fixtures.js";
import { TodoBuilder } from "../../api/builders/TodoBuilder.js";

test.describe("DELETE /todos/:id", () => {
  test(
    "DELETE /todos/:id удаляет существующий todo со статусом 200 @delete",
    { tag: "@delete" },
    async ({ api }) => {
      const created = await api.todos.create(
        new TodoBuilder().withTitle("будет удалён").build(),
      );
      const { id } = await created.json();

      const response = await api.todos.delete(id);

      expect(response.status()).toBe(200);
    },
  );

  test(
    "Удалённый todo больше не доступен для получения (404) @delete",
    { tag: "@delete" },
    async ({ api }) => {
      const created = await api.todos.create(
        new TodoBuilder().withTitle("пропадёт после удаления").build(),
      );
      const { id } = await created.json();
      await api.todos.delete(id);

      const response = await api.todos.getById(id);

      expect(response.status()).toBe(404);
    },
  );

  test(
    "DELETE /todos/:id возвращает 404, если todo не существует @delete",
    { tag: "@delete" },
    async ({ api }) => {
      const response = await api.todos.delete(999999);

      expect(response.status()).toBe(404);
      const body = await response.json();
      expect(body.errorMessages[0]).toContain("999999");
    },
  );
});
