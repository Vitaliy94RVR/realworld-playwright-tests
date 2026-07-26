import { test as base } from '@playwright/test';
import { ChallengerController } from '../controllers/ChallengerController.js';
import { ChallengesController } from '../controllers/ChallengesController.js';
import { TodosController } from '../controllers/TodosController.js';
import { HeartbeatController } from '../controllers/HeartbeatController.js';

class ApiFacade {
    constructor(request) {
        this.challenger = new ChallengerController(request);
        this.challenges = new ChallengesController(request);
        this.todos = new TodosController(request);
        this.heartbeat = new HeartbeatController(request);
    }

    async startSession() {
        await this.challenger.create();
        this.challenges.guid = this.challenger.guid;
        this.todos.guid = this.challenger.guid;
        this.heartbeat.guid = this.challenger.guid;
    }
}

export const test = base.extend({
    api: async ({ request }, use) => {
        const facade = new ApiFacade(request);
        await facade.startSession();
        await use(facade);
    },
});

export const expect = base.expect;
