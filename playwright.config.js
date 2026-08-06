// @ts-check
import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const UI_BASE_URL = process.env.UI_BASE_URL || "https://demo.realworld.show/";
const API_BASE_URL =
  process.env.API_BASE_URL || "https://restful-booker.herokuapp.com";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  /* Запускать тесты внутри файлов параллельно */
  fullyParallel: true,
  /* Падать сборку на CI, если случайно остался test.only в коде */
  forbidOnly: !!process.env.CI,
  /* Ретраи на CI, и один ретрай локально для сглаживания нестабильности demo-сайта */
  retries: process.env.CI ? 2 : 1,
  /* Демо-сайт для UI-тестов ограничивает частоту регистрации новых пользователей,
     поэтому тесты запускаются последовательно (1 воркер) как локально, так и на CI. */
  workers: 1,
  /* Репортеры: список в консоли, стандартный HTML, Allure для детальной отчётности
     и кастомный репортер для уведомлений в Telegram по итогам прогона. */
  reporter: [
    ["list"],
    ["html"],
    ["allure-playwright", { resultsDir: "allure-results" }],
    ["./reporters/TelegramReporter.js"],
  ],
  /* Общие настройки для всех проектов ниже. См. https://playwright.dev/docs/api/class-testoptions */
  use: {
    /* Собирать трейс при повторном прогоне упавшего теста. См. https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  /* Конфигурация проектов */
  projects: [
    {
      name: "ui",
      testDir: "./tests/ui",
      // Регистрация нового пользователя перед каждым тестом чувствительна к rate-limit
      // демо-сайта при большом числе параллельных запросов, поэтому UI-тесты идут последовательно.
      fullyParallel: false,
      use: {
        baseURL: UI_BASE_URL,
      },
    },
    {
      name: "api",
      testDir: "./tests/api",
      use: {
        baseURL: API_BASE_URL,
      },
    },
  ],
});
