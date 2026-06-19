export class SettingsPage {
    constructor(page) {
        this.page = page;
        this.bioInput = page.getByPlaceholder('Short bio about you');
        this.saveButton = page.getByRole('button', { name: 'Update Settings' });
    }

    async goto() {
        await this.page.goto('https://demo.realworld.show/settings');
    }

    async updateBio(bio) {
        await this.bioInput.clear();
        await this.bioInput.fill(bio);
        await this.saveButton.click();
    }
}
