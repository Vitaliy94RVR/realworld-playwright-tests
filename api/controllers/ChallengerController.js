export class ChallengerController {
    constructor(request) {
        this.request = request;
        this.guid = null;
    }

    async create() {
        const response = await this.request.post('/challenger');
        this.guid = response.headers()['x-challenger'];
        return response;
    }

    async getChallenges() {
        return this.request.get('/challenges', {
            headers: { 'X-CHALLENGER': this.guid },
        });
    }
}
