import { EditorPage, ArticlePage } from '../pages';

/**
 * Facade — реестр Page Object'ов, задействованных в работе со статьёй,
 * плюс один координирующий метод (по аналогии с ApiFacade на API-стороне).
 *
 * articlePage и editorPage — публичные свойства: тест обращается к ним
 * напрямую, когда ему нужен конкретный шаг (edit, delete, addComment,
 * updateTitle), а не готовый сценарий. Композиция шагов в сценарий —
 * ответственность теста, а не фасада.
 */
export class ArticleFacade {
    constructor(page) {
        this.page = page;
        this.editorPage = new EditorPage(page);
        this.articlePage = new ArticlePage(page);
    }

    /**
     * Facade-метод: скрывает работу с EditorPage (переход на страницу
     * редактора + заполнение и публикацию формы) за одним вызовом.
     * Возвращает ArticlePage, так как результат действия отображается
     * на другой странице, к которой у теста иначе не было бы доступа.
     */
    async publishArticle(article) {
        await this.editorPage.goto();
        await this.editorPage.fillAndPublish(article);
        return this.articlePage;
    }
}
