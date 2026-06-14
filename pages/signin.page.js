export class SignInPage {
    constructor(page) {
        // это браузер
        this.page = page;
        // здесь мы описываем техническую реализацию страницы
        // здесь все про элементы

        // поле Email
        this.emailInput = page.getByRole('textbox', { name: 'Email' });

        // поле Password
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });

        // кнопка Sign in
        this.signinButton = page.getByRole('button', { name: 'Sign in' });

        // заголовок страницы (на сайте называется "Sign in")
        this.heading = page.getByRole('heading', { name: 'Sign in' });
    }

    // Бизнес-сценарии на страничке

    // проверить что форма входа видна
    getHeading() {
        return this.heading;
    }
}
