import { test as base } from '@playwright/test';
import { UiFacade } from '../facades/UiFacade.js';
import { UserBuilder } from '../builders/UserBuilder.js';

export const test = base.extend({
    ui: async ({ page }, use) => {
        const facade = new UiFacade(page);
        await use(facade);
    },

    // Только что зарегистрированный пользователь, готовый для тестов, которым нужна авторизованная сессия.
    registeredUser: async ({ ui }, use) => {
        const user = new UserBuilder().build();
        await ui.auth.registerNewUser(user);
        await use(user);
    },
});

export const expect = base.expect;
