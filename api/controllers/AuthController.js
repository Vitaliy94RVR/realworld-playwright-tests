import { AUTH_CREDENTIALS } from '../constants/api.constants.js';

export class AuthController {
    constructor(request) {
        this.request = request;
        this.token = null;
    }

    /**
     * Получает токен авторизации через POST /auth.
     * Токен нужен для update/delete бронирований.
     */
    async createToken(credentials = AUTH_CREDENTIALS) {
        const response = await this.request.post('/auth', { data: credentials });
        const body = await response.json();
        this.token = body.token;
        return response;
    }
}
