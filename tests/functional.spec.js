import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/main.page';
import { ArticlePage } from '../pages/article.page';

// Тест 1: Главная страница содержит логотип conduit
test('Главная страница содержит логотип conduit', async ({ page }) => {
    // Инициализируем страничку
    const main = new MainPage(page);

    // Открываем главную страницу
    await main.goto();

    // Проверяем что логотип виден
    await expect(main.logo).toBeVisible();
});

// Тест 2: На главной странице есть список статей
test('На главной странице отображаются статьи', async ({ page }) => {
    // Инициализируем страничку
    const main = new MainPage(page);

    // Открываем главную страницу
    await main.goto();

    // Проверяем что первая статья видна
    await expect(main.firstArticleTitle).toBeVisible();
});

// Тест 3: Можно открыть статью и увидеть её заголовок
test('Можно открыть статью', async ({ page }) => {
    // Инициализируем странички
    const main = new MainPage(page);
    const article = new ArticlePage(page);

    // Открываем главную страницу
    await main.goto();

    // Нажимаем на первую статью
    await main.openFirstArticle();

    // Проверяем что заголовок статьи виден
    await expect(article.title).toBeVisible();
});

// Тест 4: Можно перейти на страницу Login
test('Можно перейти на страницу Login', async ({ page }) => {
    // Инициализируем страничку
    const main = new MainPage(page);

    // Открываем главную страницу
    await main.goto();

    // Нажимаем на кнопку Login
    await main.gotoSignIn();

    // Проверяем что URL изменился на /login
    await expect(page).toHaveURL(/#\/login/);
});

// Тест 5: В сайдбаре отображается облако тегов
test('В сайдбаре отображается облако тегов', async ({ page }) => {
    // Инициализируем страничку
    const main = new MainPage(page);

    // Открываем главную страницу
    await main.goto();

    // Проверяем что первый тег виден
    await expect(main.firstTag).toBeVisible();
});
