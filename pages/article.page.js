export class ArticlePage {
    constructor(page) {
        this.page = page;
        this.title = page.locator('.article-page h1');
        this.deleteButton = page.getByRole('button', { name: 'Delete Article' }).first();
        this.editButton = page.getByRole('link', { name: 'Edit Article' }).first();
        this.commentInput = page.getByPlaceholder('Write a comment...');
        this.postCommentButton = page.getByRole('button', { name: 'Post Comment' });
        this.commentText = page.locator('.card-text');
    }

    async deleteArticle() {
        await this.deleteButton.click();
    }

    async addComment(text) {
        await this.commentInput.fill(text);
        await this.postCommentButton.click();
    }
}
