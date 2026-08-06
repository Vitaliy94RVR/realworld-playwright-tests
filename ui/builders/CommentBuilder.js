import { faker } from '@faker-js/faker';

export class CommentBuilder {
    constructor() {
        this.comment = {
            text: faker.lorem.sentence(),
        };
    }

    withText(text) {
        this.comment.text = text;
        return this;
    }

    build() {
        return this.comment;
    }
}
