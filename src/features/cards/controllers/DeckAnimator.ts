export class DeckAnimator {
    private classFront = ['z-30', 'rotate-0', 'translate-x-0', 'translate-y-0', 'scale-100', 'opacity-100', 'shadow-[0_20px_50px_rgba(0,0,0,0.3)]'];
    private classMiddle = ['z-20', 'rotate-3', 'translate-x-4', 'translate-y-2', 'sm:translate-x-7', 'sm:translate-y-4', 'scale-100', 'opacity-100', 'shadow-lg'];
    private classBack = ['z-10', 'rotate-12', 'translate-x-8', 'translate-y-4', 'sm:translate-x-14', 'sm:translate-y-8', 'scale-100', 'opacity-100', 'shadow-md'];
    private classHidden = ['z-0', 'rotate-[15deg]', 'translate-x-[2.5rem]', 'translate-y-[1.5rem]', 'scale-90', 'opacity-0', 'shadow-none', 'pointer-events-none'];

    public renderDeckClasses(cards: HTMLElement[], deckOrder: number[]) {
        deckOrder.forEach((cardIndex, visualPosition) => {
            const card = cards[cardIndex];
            if (!card) return;

            card.classList.remove(...this.classFront, ...this.classMiddle, ...this.classBack, ...this.classHidden);

            if (visualPosition === 0) {
                card.classList.add(...this.classFront);
            } else if (visualPosition === 1) {
                card.classList.add(...this.classMiddle);
            } else if (visualPosition === 2) {
                card.classList.add(...this.classBack);
            } else {
                card.classList.add(...this.classHidden);
            }
        });
    }

    public animateNext(
        frontCard: HTMLElement,
        deckOrder: number[],
        cards: HTMLElement[],
        onComplete: () => void
    ) {
        frontCard.style.setProperty('--tw-translate-x', '150px');
        frontCard.style.setProperty('--tw-translate-y', '-80px');
        frontCard.style.setProperty('--tw-rotate', '35deg');
        frontCard.style.opacity = '0';

        setTimeout(() => {
            deckOrder.push(deckOrder.shift()!);
            this.renderDeckClasses(cards, deckOrder);

            frontCard.style.removeProperty('--tw-translate-x');
            frontCard.style.removeProperty('--tw-translate-y');
            frontCard.style.removeProperty('--tw-rotate');
            frontCard.style.opacity = '';

            onComplete();
        }, 250);
    }

    public animatePrev(
        backCard: HTMLElement,
        deckOrder: number[],
        cards: HTMLElement[],
        onComplete: () => void
    ) {
        backCard.style.transition = 'none';
        backCard.style.zIndex = '40';
        backCard.classList.remove('opacity-0');
        backCard.style.setProperty('--tw-translate-x', '-150px');
        backCard.style.setProperty('--tw-translate-y', '-80px');
        backCard.style.setProperty('--tw-rotate', '-35deg');

        // Forzar reflow para aplicar clases sin transición
        void backCard.offsetWidth;
        backCard.style.transition = 'all 0.5s cubic-bezier(0, 0, 0.2, 1)';

        deckOrder.unshift(deckOrder.pop()!);
        this.renderDeckClasses(cards, deckOrder);

        backCard.style.removeProperty('--tw-translate-x');
        backCard.style.removeProperty('--tw-translate-y');
        backCard.style.removeProperty('--tw-rotate');

        setTimeout(() => {
            backCard.style.zIndex = '';
            backCard.style.transition = '';
            onComplete();
        }, 400);
    }
}
