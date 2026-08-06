import { AuthFacade } from './AuthFacade.js';
import { ArticleFacade } from './ArticleFacade.js';
import { ProfileFacade } from './ProfileFacade.js';

export class UiFacade {
    constructor(page) {
        this.auth = new AuthFacade(page);
        this.articles = new ArticleFacade(page);
        this.profile = new ProfileFacade(page);
    }
}
