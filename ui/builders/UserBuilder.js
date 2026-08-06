import { faker } from '@faker-js/faker';

export class UserBuilder {
    constructor() {
        this.user = {
            username: faker.internet.username().slice(0, 15),
            email: faker.internet.email({ lastName: 'BIN', provider: 'robot.dev' }),
            password: faker.internet.password({ length: 10 }),
        };
    }

    withUsername(username) {
        this.user.username = username;
        return this;
    }

    withEmail(email) {
        this.user.email = email;
        return this;
    }

    withPassword(password) {
        this.user.password = password;
        return this;
    }

    build() {
        return this.user;
    }
}
