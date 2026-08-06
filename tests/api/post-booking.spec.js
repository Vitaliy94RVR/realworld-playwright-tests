import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { BookingBuilder } from '../../api/builders/BookingBuilder.js';

test.describe('POST /booking', () => {
    test('POST /booking создаёт новое бронирование со статусом 200 @post', { tag: '@post' }, async ({ api }) => {
        const payload = new BookingBuilder()
            .withFirstname('Пётр')
            .withLastname('Иванов')
            .withTotalPrice(500)
            .build();

        const response = await api.booking.create(payload);

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toHaveProperty('bookingid');
        expect(body.booking.firstname).toBe('Пётр');
        expect(body.booking.lastname).toBe('Иванов');
        expect(body.booking.totalprice).toBe(500);
    });
});
