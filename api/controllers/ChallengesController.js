export class ChallengesController {
    constructor(request) {
        this.request = request;
        this.guid = null;
    }

    async getAll() {
        return this.request.get('/challenges', {
            headers: { 'X-CHALLENGER': this.guid },
        });
    }
}
