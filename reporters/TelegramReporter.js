/**
 * Кастомный репортер Playwright, отправляющий сводку по результатам прогона в Telegram.
 * Активируется только если заданы переменные окружения TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID.
 */
export default class TelegramReporter {
    constructor() {
        this.botToken = process.env.TELEGRAM_BOT_TOKEN;
        this.chatId = process.env.TELEGRAM_CHAT_ID;
        this.stats = { passed: 0, failed: 0, skipped: 0, flaky: 0 };
        this.startTime = null;
    }

    onBegin() {
        this.startTime = Date.now();
    }

    onTestEnd(test, result) {
        switch (result.status) {
            case 'passed':
                if (result.retry > 0) {
                    this.stats.flaky += 1;
                } else {
                    this.stats.passed += 1;
                }
                break;
            case 'failed':
            case 'timedOut':
                this.stats.failed += 1;
                break;
            case 'skipped':
                this.stats.skipped += 1;
                break;
        }
    }

    async onEnd(result) {
        if (!this.botToken || !this.chatId) {
            // Уведомления не настроены — тихо пропускаем отправку.
            return;
        }

        const durationSec = ((Date.now() - this.startTime) / 1000).toFixed(1);
        const statusEmoji = result.status === 'passed' ? '✅' : '❌';

        const message = [
            `${statusEmoji} *Прогон тестов завершён*`,
            '',
            `Статус: *${result.status}*`,
            `Длительность: ${durationSec} сек`,
            '',
            `✅ Passed: ${this.stats.passed}`,
            `⚠️ Flaky: ${this.stats.flaky}`,
            `❌ Failed: ${this.stats.failed}`,
            `⏭️ Skipped: ${this.stats.skipped}`,
        ].join('\n');

        await this.sendMessage(message);
    }

    async sendMessage(text) {
        const url = `https://api.telegram.org/bot${this.botToken}/sendMessage`;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: this.chatId,
                    text,
                    parse_mode: 'Markdown',
                }),
            });

            if (!response.ok) {
                console.error(`[TelegramReporter] Не удалось отправить уведомление: ${response.status} ${response.statusText}`);
            }
        } catch (error) {
            console.error('[TelegramReporter] Ошибка при отправке уведомления в Telegram:', error.message);
        }
    }
}
