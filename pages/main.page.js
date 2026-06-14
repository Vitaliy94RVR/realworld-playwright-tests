// todo
const URL = 'https://realworld.qa.guru/';

export class MainPage {
    constructor(page) {
        // это браузер
        this.page = page;
        // здесь мы описываем техническую реализацию страницы
        // здесь все про элементы
        this.signupButton = page.getByRole('link', { name: 'Sign up' });

        // кнопка Login в шапке навигации
        this.signinButton = page.getByRole('link', { name: 'Login' });

        // логотип сайта
        this.logo = page.locator('.navbar-brand');

        // первая статья в списке
        this.firstArticleTitle = page.locator('.preview-link h1').first();

        // первый тег в облаке тегов
        this.firstTag = page.locator('.tag-list .tag-pill').first();

        // кнопка второй страницы пагинации
        this.secondPageButton = page.locator('.pagination .page-item').nth(1).locator('a');
    }

    // Бизнес-сценарии на страничке
    async gotoRegister() {
        await this.signupButton.click();
    }

    async goto() {
        await this.page.goto(URL);
    }

    // перейти на страницу входа
    async gotoSignIn() {
        await this.signinButton.click();
    }

    // нажать на первую статью
    async openFirstArticle() {
        await this.firstArticleTitle.click();
    }

    // нажать на первый тег
    async clickFirstTag() {
        await this.firstTag.click();
    }

    // нажать на вторую страницу пагинации
    async goToSecondPage() {
        await this.secondPageButton.click();
    }
}
