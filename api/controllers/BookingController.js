export class BookingController {
    constructor(request) {
        this.request = request;
        this.token = null;
    }

    authHeaders() {
        return this.token ? { Cookie: `token=${this.token}` } : {};
    }

    async getById(id) {
        return this.request.get(`/booking/${id}`);
    }

    async create(payload) {
        return this.request.post('/booking', { data: payload });
    }

    async update(id, payload) {
        return this.request.put(`/booking/${id}`, {
            headers: this.authHeaders(),
            data: payload,
        });
    }

    async delete(id) {
        return this.request.delete(`/booking/${id}`, { headers: this.authHeaders() });
    }
}
