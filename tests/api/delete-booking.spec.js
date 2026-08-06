import { test, expect } from "../../api/fixtures/api.fixtures.js";
import { BookingBuilder } from "../../api/builders/BookingBuilder.js";

test.describe("DELETE /booking/:id", () => {
  test(
    "DELETE /booking/:id удаляет существующее бронирование @delete",
    { tag: "@delete" },
    async ({ api }) => {
      const created = await api.booking.create(new BookingBuilder().build());
      const { bookingid } = await created.json();

      const response = await api.booking.delete(bookingid);

      expect(response.status()).toBe(201);

      const getResponse = await api.booking.getById(bookingid);
      expect(getResponse.status()).toBe(404);
    },
  );
});
