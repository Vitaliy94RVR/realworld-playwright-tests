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
}
