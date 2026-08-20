export class ArticlePage {
    constructor(page) {
        this.page = page;
        this.title = page.locator('.article-page h1');
        // Тело статьи рендерится как markdown-контент внутри блока .article-content.
        this.body = page.locator('.article-content');
        this.deleteButton = page.getByRole('button', { name: 'Delete Article' }).first();
        this.editButton = page.getByRole('link', { name: 'Edit Article' }).first();
        this.commentInput = page.getByPlaceholder('Write a comment...');
        this.postCommentButton = page.getByRole('button', { name: 'Post Comment' });
        this.commentText = page.locator('.card-text');
    }

    async delete() {
        await this.deleteButton.click();
    }

    async edit() {
        await this.editButton.click();
    }

    async addComment(comment) {
        await this.commentInput.fill(comment.text);
        await this.postCommentButton.click();
    }
}
