// Базовый URL API задаётся через baseURL проекта в playwright.config.js
// (переменная API_BASE_URL), поэтому здесь дублировать его не нужно.

export const ENDPOINTS = {
    AUTH: '/auth',
    BOOKING: '/booking',
    BOOKING_BY_ID: (id) => `/booking/${id}`,
};

// Учётные данные берутся из .env и не хранятся в коде.
// Fallback — публичные демо-креды Restful-booker из его документации,
// нужны, чтобы проект запускался «из коробки» без настройки.
export const AUTH_CREDENTIALS = {
    username: process.env.API_USERNAME || 'admin',
    password: process.env.API_PASSWORD || 'password123',
};
