export class TodosController {
    constructor(request) {
        this.request = request;
        this.guid = null;
    }

    headers(extraHeaders = {}) {
        return { 'X-CHALLENGER': this.guid, ...extraHeaders };
    }

    async getAll(extraHeaders = {}) {
        return this.request.get('/todos', { headers: this.headers(extraHeaders) });
    }

    async getById(id) {
        return this.request.get(`/todos/${id}`, { headers: this.headers() });
    }

    async head() {
        return this.request.head('/todos', { headers: this.headers() });
    }

    async options(path) {
        return this.request.fetch(path, { method: 'OPTIONS', headers: this.headers() });
    }

    async create(payload) {
        return this.request.post('/todos', {
            headers: this.headers({ 'Content-Type': 'application/json' }),
            data: payload,
        });
    }

    async createRaw(body, extraHeaders = {}) {
        return this.request.post('/todos', {
            headers: this.headers(extraHeaders),
            data: body,
        });
    }

    async amend(id, payload) {
        return this.request.post(`/todos/${id}`, {
            headers: this.headers({ 'Content-Type': 'application/json' }),
            data: payload,
        });
    }

    async update(id, payload) {
        return this.request.put(`/todos/${id}`, {
            headers: this.headers({ 'Content-Type': 'application/json' }),
            data: payload,
        });
    }

    async patch(id, payload) {
        return this.request.fetch(`/todos/${id}`, {
            method: 'PATCH',
            headers: this.headers({ 'Content-Type': 'application/json' }),
            data: payload,
        });
    }

    async delete(id) {
        return this.request.delete(`/todos/${id}`, { headers: this.headers() });
    }
}
