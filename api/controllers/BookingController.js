import { ENDPOINTS } from '../constants';

export class BookingController {
    constructor(request) {
        this.request = request;
        this.token = null;
    }

    authHeaders() {
        return this.token ? { Cookie: `token=${this.token}` } : {};
    }

    async getById(id) {
        return this.request.get(ENDPOINTS.BOOKING_BY_ID(id));
    }

    async create(payload) {
        return this.request.post(ENDPOINTS.BOOKING, { data: payload });
    }

    async update(id, payload) {
        return this.request.put(ENDPOINTS.BOOKING_BY_ID(id), {
            headers: this.authHeaders(),
            data: payload,
        });
    }

    async delete(id) {
        return this.request.delete(ENDPOINTS.BOOKING_BY_ID(id), { headers: this.authHeaders() });
    }
}
