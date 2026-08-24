import { test, expect } from '../../ui/fixtures';
import { ArticleBuilder, CommentBuilder } from '../../ui/builders';
import { BASE_URL } from '../../ui/constants/ui.constants.js';

test.describe('Управление статьями', () => {
    test('Пользователь может создать новую статью', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();

        const articlePage = await ui.articles.publishArticle(article);

        // Поля, отображаемые на странице статьи, проверяем прямо на ней.
        await expect(articlePage.title).toBeVisible();
        await expect(articlePage.title).toHaveText(article.title);
        await expect(articlePage.body).toHaveText(article.body);

        // description на странице статьи не отображается вовсе, поэтому проверяем
        // сохранённое значение в форме редактирования: она заполняется данными
        // с бэкенда, что даёт детерминированную сверку без зависимости от ленты.
        await ui.articles.articlePage.edit();
        const editorPage = ui.articles.editorPage;

        await expect(editorPage.titleInput).toHaveValue(article.title);
        await expect(editorPage.descriptionInput).toHaveValue(article.description);
        await expect(editorPage.bodyInput).toHaveValue(article.body);
    });

    test('Пользователь может удалить свою статью', async ({ ui, registeredUser, page }) => {
        const article = new ArticleBuilder().build();

        // Arrange: статья опубликована — промежуточное состояние доступно тесту.
        const articlePage = await ui.articles.publishArticle(article);
        await expect(articlePage.title).toHaveText(article.title);

        // Act: удаление.
        await articlePage.delete();

        await expect(page).toHaveURL(BASE_URL);
    });

    test('Пользователь может отредактировать заголовок своей статьи', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();
        const newTitle = new ArticleBuilder().build().title;

        // Arrange: статья опубликована.
        const articlePage = await ui.articles.publishArticle(article);

        // Act: редактирование заголовка.
        await articlePage.edit();
        await ui.articles.editorPage.updateTitle(newTitle);

        await expect(articlePage.title).toContainText(newTitle);
    });

    test('Пользователь может добавить комментарий к статье', async ({ ui, registeredUser }) => {
        const article = new ArticleBuilder().build();
        const comment = new CommentBuilder().build();

        const articlePage = await ui.articles.publishArticle(article);
        await articlePage.addComment(comment);

        await expect(articlePage.commentText).toContainText(comment.text);
    });
});
