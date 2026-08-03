const URL = 'https://demo.realworld.show/';

export class MainPage {
    constructor(page) {
        this.page = page;
        this.signupButton = page.getByRole('link', { name: 'Sign up' });
    }

    async goto() {
        await this.page.goto(URL);
    }

    async gotoRegister() {
        await this.signupButton.click();
    }
}
