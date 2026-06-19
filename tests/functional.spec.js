import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { MainPage } from '../pages/main.page';
import { RegisterPage } from '../pages/register.page';
import { EditorPage } from '../pages/editor.page';
import { ArticlePage } from '../pages/article.page';
import { SettingsPage } from '../pages/settings.page';

const user = {
    username: faker.internet.username().slice(0, 15),
    email: faker.internet.email({ lastName: 'BIN', provider: 'robot.dev' }),
    password: faker.internet.password({ length: 10 }),
};

test.beforeEach(async ({ page }) => {
    const main = new MainPage(page);
    const register = new RegisterPage(page);

    await main.goto();
    await main.gotoRegister();
    await register.signup(user);
    await page.waitForURL('https://demo.realworld.show/');
});

test('Пользователь может создать новую статью', async ({ page }) => {
    const editor = new EditorPage(page);
    const article = new ArticlePage(page);

    await editor.goto();
    await editor.createArticle(
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.paragraph()
    );

    await expect(article.title).toBeVisible();
});

test('Пользователь может удалить свою статью', async ({ page }) => {
    const editor = new EditorPage(page);
    const article = new ArticlePage(page);

    await editor.goto();
    await editor.createArticle(
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.paragraph()
    );

    await article.deleteArticle();

    await expect(page).toHaveURL('https://demo.realworld.show/');
});

test('Пользователь может отредактировать свою статью', async ({ page }) => {
    const editor = new EditorPage(page);
    const article = new ArticlePage(page);

    const newTitle = faker.lorem.words(3);

    await editor.goto();
    await editor.createArticle(
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.paragraph()
    );

    await article.editButton.click();
    await editor.titleInput.clear();
    await editor.titleInput.fill(newTitle);
    await editor.publishButton.click();

    await expect(article.title).toContainText(newTitle);
});

test('Пользователь может обновить bio в настройках', async ({ page }) => {
    const settings = new SettingsPage(page);

    const newBio = faker.lorem.sentence();

    await settings.goto();
    await settings.updateBio(newBio);

    await expect(page).not.toHaveURL('https://demo.realworld.show/settings');
});

test('Пользователь может добавить комментарий к статье', async ({ page }) => {
    const editor = new EditorPage(page);
    const article = new ArticlePage(page);

    const commentText = faker.lorem.sentence();

    await editor.goto();
    await editor.createArticle(
        faker.lorem.sentence(),
        faker.lorem.sentence(),
        faker.lorem.paragraph()
    );

    await article.addComment(commentText);

    await expect(page.locator('.card-text')).toContainText(commentText);
});
