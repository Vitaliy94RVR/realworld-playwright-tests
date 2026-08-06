import { faker } from '@faker-js/faker';

export class BookingBuilder {
    constructor() {
        const checkinDate = faker.date.soon({ days: 5 });
        const checkoutDate = faker.date.soon({ days: 10, refDate: checkinDate });

        this.booking = {
            firstname: faker.person.firstName(),
            lastname: faker.person.lastName(),
            totalprice: faker.number.int({ min: 50, max: 1000 }),
            depositpaid: faker.datatype.boolean(),
            bookingdates: {
                checkin: checkinDate.toISOString().slice(0, 10),
                checkout: checkoutDate.toISOString().slice(0, 10),
            },
            additionalneeds: faker.lorem.word(),
        };
    }

    withFirstname(firstname) {
        this.booking.firstname = firstname;
        return this;
    }

    withLastname(lastname) {
        this.booking.lastname = lastname;
        return this;
    }

    withTotalPrice(totalprice) {
        this.booking.totalprice = totalprice;
        return this;
    }

    withDepositPaid(depositpaid) {
        this.booking.depositpaid = depositpaid;
        return this;
    }

    build() {
        return this.booking;
    }
}
