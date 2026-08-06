import { ROUTES } from "../constants/ui.constants.js";

export class EditorPage {
  constructor(page) {
    this.page = page;
    this.titleInput = page.getByPlaceholder("Article Title");
    this.descriptionInput = page.getByPlaceholder("What's this article about?");
    this.bodyInput = page.getByPlaceholder("Write your article (in markdown)");
    this.publishButton = page.getByRole("button", { name: "Publish Article" });
  }

  async goto() {
    await this.page.goto(ROUTES.EDITOR);
  }

  async fillAndPublish(article) {
    const { title, description, body } = article;
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.bodyInput.fill(body);
    await this.publishButton.click();
  }

  async updateTitle(newTitle) {
    await this.titleInput.clear();
    await this.titleInput.fill(newTitle);
    await this.publishButton.click();
  }
}
