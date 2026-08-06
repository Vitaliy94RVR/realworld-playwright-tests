import { ROUTES } from '../constants/ui.constants.js';

export class MainPage {
    constructor(page) {
        this.page = page;
        this.signUpLink = page.getByRole('link', { name: 'Sign up' });
    }

    async goto() {
        await this.page.goto(ROUTES.HOME);
    }

    async openSignUp() {
        await this.signUpLink.click();
    }
}
