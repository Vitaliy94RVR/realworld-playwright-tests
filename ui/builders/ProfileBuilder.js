import { faker } from '@faker-js/faker';

export class ProfileBuilder {
    constructor() {
        this.profile = {
            bio: faker.lorem.sentence(),
        };
    }

    withBio(bio) {
        this.profile.bio = bio;
        return this;
    }

    build() {
        return this.profile;
    }
}
