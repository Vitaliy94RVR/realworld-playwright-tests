import { test, expect } from '../../ui/fixtures/ui.fixtures.js';
import { ArticleBuilder } from '../../ui/builders/ArticleBuilder.js';
import { CommentBuilder } from '../../ui/builders/CommentBuilder.js';
import { BASE_URL } from '../../ui/constants/ui.constants.js';

test.describe('Управление статьями', () => {
    test('Пользователь может создать новую статью', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();

        const articlePage = await ui.articles.publishArticle(article);

        await expect(articlePage.title).toBeVisible();
        await expect(articlePage.title).toContainText(article.title);
    });

    test('Пользователь может удалить свою статью', async ({ ui, registeredUser, page }) => {
        const article = new ArticleBuilder().build();

        await ui.articles.publishAndDeleteArticle(article);

        await expect(page).toHaveURL(BASE_URL);
    });

    test('Пользователь может отредактировать заголовок своей статьи', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();
        const newTitle = new ArticleBuilder().build().title;

        const articlePage = await ui.articles.publishAndEditTitle(article, newTitle);

        await expect(articlePage.title).toContainText(newTitle);
    });

    test('Пользователь может добавить комментарий к статье', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();
        const comment = new CommentBuilder().build();

        const articlePage = await ui.articles.publishArticleWithComment(article, comment);

        await expect(articlePage.commentText).toContainText(comment.text);
    });
});
