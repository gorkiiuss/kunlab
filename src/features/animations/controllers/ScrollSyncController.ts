import { scrollY } from '../../../core/store/scrollStore';
import { ScrollHeroController } from './ScrollHeroController';
import { ScrollLogoController } from './ScrollLogoController';
import { ScrollGhostCardsController } from './ScrollGhostCardsController';

export class ScrollSyncController {
    private cleanupFn: (() => void) | null = null;

    // Sub-Controllers
    private heroController: ScrollHeroController;
    private logoController: ScrollLogoController;
    private ghostCardsController: ScrollGhostCardsController;

    constructor(categoriesIds: string[]) {
        this.heroController = new ScrollHeroController();
        this.logoController = new ScrollLogoController();
        this.ghostCardsController = new ScrollGhostCardsController(categoriesIds);
    }

    public init() {
        this.heroController.init();
        this.logoController.init();
        this.ghostCardsController.init();

        // Suscribirse al store de scroll global
        this.cleanupFn = scrollY.subscribe((currentScrollY) => {
            this.handleScroll(currentScrollY);
        });
    }

    public destroy() {
        if (this.cleanupFn) {
            this.cleanupFn();
        }
        this.heroController.destroy();
    }

    private handleScroll(currentScrollY: number) {
        this.heroController.handleScroll(currentScrollY);
        this.logoController.handleScroll(currentScrollY);
        this.ghostCardsController.handleScroll();
    }
}
