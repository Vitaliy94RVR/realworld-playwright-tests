export class RegisterPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.emailInput = page.getByPlaceholder('Email');
        this.passwordInput = page.getByPlaceholder('Password');
        this.signupButton = page.getByRole('button', { name: 'Sign up' });
    }

    async signup(user) {
        const { email, password, username } = user;
        await this.usernameInput.fill(username);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signupButton.click();
    }
}
