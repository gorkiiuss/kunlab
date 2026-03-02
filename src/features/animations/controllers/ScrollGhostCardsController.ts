export class ScrollGhostCardsController {
    private categoriesIds: string[];

    constructor(categoriesIds: string[]) {
        this.categoriesIds = categoriesIds;
    }

    public init() {
        this.initGhostCards();
    }

    public handleScroll() {
        this.updateGhostCardsAnimation();
    }

    private initGhostCards() {
        this.categoriesIds.forEach((catId) => {
            const originalCard = document.getElementById(`card-original-${catId}`);
            if (!originalCard) return;

            let ghost = document.getElementById(`ghost-${catId}`) as HTMLElement;
            if (!ghost) {
                ghost = originalCard.cloneNode(true) as HTMLElement;
                ghost.id = `ghost-${catId}`;
                ghost.style.position = 'fixed';
                ghost.style.margin = '0';
                ghost.style.top = '0';
                ghost.style.left = '0';
                ghost.style.transition = 'none';
                ghost.style.pointerEvents = 'none';
                ghost.style.zIndex = '40';

                ghost.className = originalCard.className.replace(/shadow-[^\s]+|rotate-[^\s]+|translate-[^\s]+|scale-[^\s]+/g, '').replace('absolute', '');
                ghost.classList.add('shadow-2xl');

                document.body.appendChild(ghost);
            }
        });
    }

    private updateGhostCardsAnimation() {
        this.categoriesIds.forEach((catId) => {
            const originalCard = document.getElementById(`card-original-${catId}`);
            const dropzone = document.getElementById(`dropzone-${catId}`);
            const ghost = document.getElementById(`ghost-${catId}`) as HTMLElement;
            const section = document.getElementById(`section-${catId}`);

            if (!originalCard || !dropzone || !ghost || !section) return;

            const deckRect = originalCard.getBoundingClientRect();
            const sectionRect = section.getBoundingClientRect();

            const windowH = window.innerHeight;
            const startY = windowH * 0.95;
            const endY = windowH * 0.45;

            let flightProgress = 0;
            if (sectionRect.top > startY) flightProgress = 0;
            else if (sectionRect.top < endY) flightProgress = 1;
            else flightProgress = (startY - sectionRect.top) / (startY - endY);

            if (flightProgress <= 0) {
                ghost.style.opacity = '0';
                originalCard.style.opacity = '1';
                return;
            }

            originalCard.style.opacity = '0';
            ghost.style.opacity = '1';
            ghost.style.transformOrigin = 'top left';

            const startW = originalCard.offsetWidth;
            const startH = originalCard.offsetHeight;
            const endW = sectionRect.width;
            const endH = sectionRect.height;

            const startX = deckRect.left;
            const startY_pos = deckRect.top;
            const endX = sectionRect.left;
            const endY_pos = sectionRect.top;

            const currentX = startX + (endX - startX) * flightProgress;
            const moveY = startY_pos + (endY_pos - startY_pos) * flightProgress;
            const currentW = startW + (endW - startW) * flightProgress;
            const currentH = startH + (endH - startH) * flightProgress;

            const currentRadius = 48 + (24 - 48) * flightProgress;
            const rotation = Math.sin(flightProgress * Math.PI) * 15;

            const summaryView = ghost.querySelector('.card-summary') as HTMLElement;
            const expandedView = ghost.querySelector('.card-expanded') as HTMLElement;

            let summaryOpacity = Math.max(0, 1 - (flightProgress * 2));
            let expandedOpacity = Math.max(0, (flightProgress - 0.5) * 2);

            ghost.style.transition = 'none';
            ghost.style.transform = `translate(${currentX}px, ${moveY}px) rotate(${rotation}deg)`;
            ghost.style.width = `${currentW}px`;
            ghost.style.height = `${currentH}px`;
            ghost.style.borderRadius = `${currentRadius}px`;

            if (summaryView && expandedView) {
                summaryView.style.opacity = summaryOpacity.toString();
                expandedView.style.opacity = expandedOpacity.toString();
            }

            if (flightProgress >= 1) {
                ghost.style.pointerEvents = 'auto';
                if (expandedView) expandedView.style.pointerEvents = 'auto';
            } else {
                ghost.style.pointerEvents = 'none';
                if (expandedView) expandedView.style.pointerEvents = 'none';
            }
        });
    }
}
