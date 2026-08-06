import { ROUTES } from "../constants/ui.constants.js";

export class SettingsPage {
  constructor(page) {
    this.page = page;
    this.bioInput = page.getByPlaceholder("Short bio about you");
    this.updateSettingsButton = page.getByRole("button", {
      name: "Update Settings",
    });
  }

  async goto() {
    await this.page.goto(ROUTES.SETTINGS);
  }

  async updateBio(profile) {
    await this.bioInput.clear();
    await this.bioInput.fill(profile.bio);
    await this.updateSettingsButton.click();
    // После клика происходит переход на страницу профиля.
    // Ждём, пока страница полностью загрузится, прежде чем возвращаться в настройки.
    await this.page.waitForLoadState("networkidle");
  }
}
