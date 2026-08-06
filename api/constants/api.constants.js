export const BASE_URL = 'https://restful-booker.herokuapp.com';

export const ENDPOINTS = {
    AUTH: '/auth',
    BOOKING: '/booking',
    BOOKING_BY_ID: (id) => `/booking/${id}`,
};

export const AUTH_CREDENTIALS = {
    username: 'admin',
    password: 'password123',
};
