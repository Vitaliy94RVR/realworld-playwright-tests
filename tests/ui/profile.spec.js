import { test, expect } from '../../ui/fixtures/ui.fixtures.js';
import { ProfileBuilder } from '../../ui/builders/ProfileBuilder.js';

test.describe('Настройки профиля', () => {
    test('Пользователь может обновить bio в настройках', async ({ ui, registeredUser }) => {
        const profile = new ProfileBuilder().build();

        const settingsPage = await ui.profile.updateBio(profile);

        await expect(settingsPage.bioInput).toHaveValue(profile.bio);
    });
});
