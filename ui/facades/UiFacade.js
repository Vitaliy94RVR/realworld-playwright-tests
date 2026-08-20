import { AuthFacade } from './AuthFacade.js';
import { ArticleFacade } from './ArticleFacade.js';
import { ProfileFacade } from './ProfileFacade.js';
// Прямые импорты соседних файлов внутри одной папки — намеренно:
// импорт './index.js' из UiFacade создал бы циклическую зависимость,
// так как index.js сам реэкспортирует UiFacade.

export class UiFacade {
    constructor(page) {
        this.auth = new AuthFacade(page);
        this.articles = new ArticleFacade(page);
        this.profile = new ProfileFacade(page);
    }
}
