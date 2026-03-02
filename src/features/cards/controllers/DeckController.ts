import { DeckAnimator } from './DeckAnimator';

export class DeckController {
    private cards: HTMLElement[] = [];
    private btnPrev: HTMLElement | null = null;
    private btnNext: HTMLElement | null = null;
    private btnCenter: HTMLElement | null = null;
    private mobilePrev: HTMLElement | null = null;
    private mobileNext: HTMLElement | null = null;
    private desktopTriggers: HTMLElement | null = null;
    private desktopPrevInd: HTMLElement | null = null;
    private desktopNextInd: HTMLElement | null = null;

    private deckOrder: number[] = [];
    private isAnimating: boolean = false;
    private animator: DeckAnimator;

    constructor() {
        this.animator = new DeckAnimator();
    }

    public init() {
        this.cards = Array.from(document.querySelectorAll('.postit-card')) as HTMLElement[];
        if (this.cards.length === 0) return;

        this.btnPrev = document.getElementById('deck-prev');
        this.btnNext = document.getElementById('deck-next');
        this.btnCenter = document.getElementById('deck-center');
        this.mobilePrev = document.getElementById('mobile-prev');
        this.mobileNext = document.getElementById('mobile-next');

        this.desktopTriggers = document.getElementById('desktop-deck-triggers');
        this.desktopPrevInd = document.getElementById('desktop-prev-indicator');
        this.desktopNextInd = document.getElementById('desktop-next-indicator');

        this.deckOrder = Array.from({ length: this.cards.length }, (_, i) => i);

        this.animator.renderDeckClasses(this.cards, this.deckOrder);
        this.attachEventListeners();
    }

    public destroy() {
        this.btnNext?.removeEventListener('click', this.handleNextClick);
        this.mobileNext?.removeEventListener('click', this.handleNextClick);
        this.btnPrev?.removeEventListener('click', this.handlePrevClick);
        this.mobilePrev?.removeEventListener('click', this.handlePrevClick);
        this.btnCenter?.removeEventListener('click', this.handleCenterClick);
        window.removeEventListener('scroll', this.handleScroll);
    }

    private attachEventListeners() {
        this.btnNext?.addEventListener('click', this.handleNextClick);
        this.mobileNext?.addEventListener('click', this.handleNextClick);

        this.btnPrev?.addEventListener('click', this.handlePrevClick);
        this.mobilePrev?.addEventListener('click', this.handlePrevClick);

        this.btnCenter?.addEventListener('click', this.handleCenterClick);

        window.addEventListener('scroll', this.handleScroll);
    }

    private handleCenterClick = () => {
        if (this.isAnimating || window.scrollY > 100) return;
        const activeCategoryIndex = this.deckOrder[0];
        const activeCard = this.cards[activeCategoryIndex];
        if (!activeCard) return;

        const originalIndex = activeCard.dataset.index;
        const targetSection = document.querySelectorAll('[id^="section-"]')[originalIndex as any];

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    private handleNextClick = () => {
        if (this.isAnimating || window.scrollY > 100) return;
        this.isAnimating = true;

        const frontCard = this.cards[this.deckOrder[0]];

        this.animator.animateNext(frontCard, this.deckOrder, this.cards, () => {
            setTimeout(() => { this.isAnimating = false; }, 50);
        });
    };

    private handlePrevClick = () => {
        if (this.isAnimating || window.scrollY > 100) return;
        this.isAnimating = true;

        const lastElIndex = this.deckOrder.length - 1;
        const backCard = this.cards[this.deckOrder[lastElIndex]];

        this.animator.animatePrev(backCard, this.deckOrder, this.cards, () => {
            this.isAnimating = false;
        });
    };

    private handleScroll = () => {
        if (window.scrollY > 100) {
            this.mobilePrev?.style.setProperty('opacity', '0', 'important');
            this.mobileNext?.style.setProperty('opacity', '0', 'important');
            this.mobilePrev?.style.setProperty('pointer-events', 'none', 'important');
            this.mobileNext?.style.setProperty('pointer-events', 'none', 'important');
            this.desktopTriggers?.style.setProperty('pointer-events', 'none', 'important');

            this.desktopPrevInd?.style.setProperty('opacity', '0', 'important');
            this.desktopNextInd?.style.setProperty('opacity', '0', 'important');
        } else {
            this.mobilePrev?.style.removeProperty('opacity');
            this.mobileNext?.style.removeProperty('opacity');
            this.mobilePrev?.style.removeProperty('pointer-events');
            this.mobileNext?.style.removeProperty('pointer-events');
            this.desktopTriggers?.style.removeProperty('pointer-events');

            this.desktopPrevInd?.style.removeProperty('opacity');
            this.desktopNextInd?.style.removeProperty('opacity');
        }
    };
}
