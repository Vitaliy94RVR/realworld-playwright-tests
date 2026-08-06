import { test, expect } from '../../api/fixtures/api.fixtures.js';
import { BookingBuilder } from '../../api/builders/BookingBuilder.js';

test.describe('PUT /booking/:id', () => {
    test('PUT /booking/:id полностью обновляет бронирование со статусом 200 @put', { tag: '@put' }, async ({ api }) => {
        const created = await api.booking.create(new BookingBuilder().withFirstname('Старое имя').build());
        const { bookingid } = await created.json();

        const payload = new BookingBuilder()
            .withFirstname('Новое имя')
            .withLastname('Новая фамилия')
            .withDepositPaid(true)
            .build();
        const response = await api.booking.update(bookingid, payload);

        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.firstname).toBe('Новое имя');
        expect(body.lastname).toBe('Новая фамилия');
        expect(body.depositpaid).toBe(true);
    });
});
