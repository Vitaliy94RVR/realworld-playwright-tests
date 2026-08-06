import { MainPage } from "../pages/MainPage.js";
import { RegisterPage } from "../pages/RegisterPage.js";
import { BASE_URL } from "../constants/ui.constants.js";

export class AuthFacade {
  constructor(page) {
    this.page = page;
    this.mainPage = new MainPage(page);
    this.registerPage = new RegisterPage(page);
  }

  /**
   * Бизнес-сценарий: новый пользователь регистрируется на сайте.
   * Инкапсулирует переход на страницу, заполнение формы и отправку в одном методе.
   */
  async registerNewUser(user) {
    await this.mainPage.goto();
    await this.mainPage.openSignUp();
    await this.registerPage.signUp(user);
    await this.page.waitForURL(BASE_URL);
  }
}
