export class ArticlePage {
    constructor(page) {
        // это браузер
        this.page = page;
        // здесь мы описываем техническую реализацию страницы
        // здесь все про элементы

        // заголовок статьи
        this.title = page.locator('.article-page h1');
    }

    // Бизнес-сценарии на страничке

    // проверить что заголовок статьи виден
    async getTitleText() {
        return this.title;
    }
}
