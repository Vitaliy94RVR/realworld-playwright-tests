import { AUTH_CREDENTIALS, ENDPOINTS } from '../constants';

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
        const response = await this.request.post(ENDPOINTS.AUTH, { data: credentials });
        const body = await response.json();
        this.token = body.token;
        return response;
    }
}
