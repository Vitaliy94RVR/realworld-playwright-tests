import { SettingsPage } from '../pages/SettingsPage.js';

export class ProfileFacade {
    constructor(page) {
        this.page = page;
        this.settingsPage = new SettingsPage(page);
    }

    /**
     * Бизнес-сценарий: пользователь обновляет bio в настройках профиля,
     * после чего страница открывается заново, чтобы можно было проверить сохранённое значение.
     */
    async updateBio(profile) {
        await this.settingsPage.goto();
        await this.settingsPage.updateBio(profile);
        await this.settingsPage.goto();
        return this.settingsPage;
    }
}
