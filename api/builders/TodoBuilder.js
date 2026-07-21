import { faker } from '@faker-js/faker';

export class TodoBuilder {
    constructor() {
        this.todo = {
            title: faker.lorem.words(3),
            doneStatus: false,
            description: faker.lorem.sentence(),
        };
    }

    withTitle(title) {
        this.todo.title = title;
        return this;
    }

    withDoneStatus(doneStatus) {
        this.todo.doneStatus = doneStatus;
        return this;
    }

    withDescription(description) {
        this.todo.description = description;
        return this;
    }

    withExtraField(fieldName, value) {
        this.todo[fieldName] = value;
        return this;
    }

    withoutDescription() {
        delete this.todo.description;
        return this;
    }

    withTooLongTitle() {
        this.todo.title = 'a'.repeat(51);
        return this;
    }

    withTooLongDescription() {
        this.todo.description = 'b'.repeat(201);
        return this;
    }

    withMaxAllowedContent() {
        this.todo.title = 'a'.repeat(50);
        this.todo.description = 'b'.repeat(200);
        return this;
    }

    build() {
        return this.todo;
    }
}
