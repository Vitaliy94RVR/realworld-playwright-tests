import { test as base } from '@playwright/test';
import { AuthController } from '../controllers/AuthController.js';
import { BookingController } from '../controllers/BookingController.js';

class ApiFacade {
    constructor(request) {
        this.auth = new AuthController(request);
        this.booking = new BookingController(request);
    }

    /**
     * Получает токен авторизации и передаёт его в BookingController
     * для последующих update/delete операций.
     */
    async authenticate() {
        await this.auth.createToken();
        this.booking.token = this.auth.token;
    }
}

export const test = base.extend({
    api: async ({ request }, use) => {
        const facade = new ApiFacade(request);
        await facade.authenticate();
        await use(facade);
    },
});

export const expect = base.expect;
