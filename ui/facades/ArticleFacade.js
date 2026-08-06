import { EditorPage } from '../pages/EditorPage.js';
import { ArticlePage } from '../pages/ArticlePage.js';

export class ArticleFacade {
    constructor(page) {
        this.page = page;
        this.editorPage = new EditorPage(page);
        this.articlePage = new ArticlePage(page);
    }

    /**
     * Бизнес-сценарий: пользователь публикует новую статью.
     * Возвращает ArticlePage, чтобы тест мог сделать проверки над результатом.
     */
    async publishArticle(article) {
        await this.editorPage.goto();
        await this.editorPage.fillAndPublish(article);
        return this.articlePage;
    }

    /**
     * Бизнес-сценарий: пользователь публикует статью, а затем удаляет её.
     */
    async publishAndDeleteArticle(article) {
        await this.publishArticle(article);
        await this.articlePage.delete();
    }

    /**
     * Бизнес-сценарий: пользователь публикует статью и редактирует её заголовок.
     */
    async publishAndEditTitle(article, newTitle) {
        await this.publishArticle(article);
        await this.articlePage.edit();
        await this.editorPage.updateTitle(newTitle);
        return this.articlePage;
    }

    /**
     * Бизнес-сценарий: пользователь публикует статью и оставляет к ней комментарий.
     */
    async publishArticleWithComment(article, comment) {
        await this.publishArticle(article);
        await this.articlePage.addComment(comment);
        return this.articlePage;
    }
}
