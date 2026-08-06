import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { BookingBuilder } from '../../api/builders/BookingBuilder.js';

test.describe('GET /booking и связанные эндпоинты', () => {
    test('GET /booking/:id возвращает данные ранее созданного бронирования @get', { tag: '@get' }, async ({ api }) => {
        const payload = new BookingBuilder().withFirstname('Иван').build();
        const created = await api.booking.create(payload);
        const { bookingid } = await created.json();

        const response = await api.booking.getById(bookingid);

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.firstname).toBe('Иван');
        expect(body.lastname).toBe(payload.lastname);
    });

    test('GET /booking/:id возвращает 404 для несуществующего id @get', { tag: '@get' }, async ({ api }) => {
        const response = await api.booking.getById(999999999);

        expect(response.status()).toBe(404);
    });
});
