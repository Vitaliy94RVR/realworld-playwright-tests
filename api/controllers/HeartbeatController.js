export class HeartbeatController {
    constructor(request) {
        this.request = request;
        this.guid = null;
    }

    async get() {
        return this.request.get('/heartbeat', {
            headers: { 'X-CHALLENGER': this.guid },
        });
    }
}
