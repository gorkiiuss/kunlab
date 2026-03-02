export class ScrollLogoController {
    private logoFlyer: HTMLElement | null = null;
    private heroDock: HTMLElement | null = null;
    private headerDock: HTMLElement | null = null;

    // Letras del flyer
    private letterU: HTMLElement | null = null;
    private letterN: HTMLElement | null = null;
    private letterA: HTMLElement | null = null;
    private letterL: HTMLElement | null = null;
    private letterB: HTMLElement | null = null;

    public init() {
        this.logoFlyer = document.getElementById('logo-flyer');
        this.heroDock = document.getElementById('hero-dock');
        this.headerDock = document.getElementById('header-dock');

        this.letterU = document.getElementById('letter-u');
        this.letterN = document.getElementById('letter-n');
        this.letterA = document.getElementById('letter-a');
        this.letterL = document.getElementById('letter-l');
        this.letterB = document.getElementById('letter-b');
    }

    public handleScroll(scrollY: number) {
        this.updateLogoFlyerAnimation(scrollY);
    }

    private updateLogoFlyerAnimation(scrollY: number) {
        if (!this.logoFlyer || !this.heroDock || !this.headerDock) return;

        const endPoint = 300;
        const progress = Math.min(1, Math.max(0, scrollY / endPoint));

        if (this.letterU && this.letterN && this.letterA && this.letterL && this.letterB) {
            const letterOpacity = (1 - progress).toString();
            this.letterU.style.opacity = letterOpacity;
            this.letterN.style.opacity = letterOpacity;
            this.letterA.style.opacity = letterOpacity;
            this.letterL.style.transform = `translateX(-${progress * 630}px)`;
            this.letterB.style.transform = `translateX(-${progress * 923}px)`;
        }

        if (progress < 1) {
            if (this.logoFlyer.parentNode !== this.heroDock) {
                this.heroDock.appendChild(this.logoFlyer);
                this.logoFlyer.style.width = '100%';
                this.logoFlyer.style.height = 'auto';
            }

            const heroRect = this.heroDock.getBoundingClientRect();
            const headerRect = this.headerDock.getBoundingClientRect();

            const deltaX = headerRect.left - heroRect.left;
            const deltaY = headerRect.top - heroRect.top;

            const moveX = deltaX * progress;
            const moveY = (deltaY + 12) * progress;
            const scale = 1 - (progress * 0.65);

            this.logoFlyer.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
        } else {
            if (this.logoFlyer.parentNode !== this.headerDock) {
                this.headerDock.appendChild(this.logoFlyer);
                this.logoFlyer.style.height = '2.8rem';
                this.logoFlyer.style.width = '260px';
                this.logoFlyer.style.flexShrink = '0';
                this.logoFlyer.style.transform = 'translateY(2px)';
            }
        }
    }
}
