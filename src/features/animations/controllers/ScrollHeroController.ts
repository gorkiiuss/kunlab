export class ScrollHeroController {
    private textWrapper: HTMLElement | null = null;
    private mainNav: HTMLElement | null = null;
    private headerDock: HTMLElement | null = null;
    private backToTopBtn: HTMLElement | null = null;

    public init() {
        this.textWrapper = document.getElementById('hero-text-wrapper');
        this.mainNav = document.getElementById('main-nav');
        this.headerDock = document.getElementById('header-dock');
        this.backToTopBtn = document.getElementById('back-to-top');

        if (this.backToTopBtn) {
            document.body.appendChild(this.backToTopBtn);
            this.backToTopBtn.addEventListener('click', this.handleScrollToTop);
        }
    }

    public destroy() {
        if (this.backToTopBtn) {
            this.backToTopBtn.removeEventListener('click', this.handleScrollToTop);
        }
    }

    public handleScroll(scrollY: number) {
        this.updateNavAndHeader(scrollY);
        this.updateHeroText(scrollY);
        this.updateBackToTop(scrollY);
    }

    private handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    private updateNavAndHeader(scrollY: number) {
        if (scrollY > 50) {
            this.mainNav?.classList.remove('bg-kbackground', 'py-3', 'md:py-4');
            this.mainNav?.classList.add('bg-kbackground/80', 'backdrop-blur-md', 'py-2', 'md:py-2');
            this.headerDock?.classList.remove('w-0', 'opacity-0');
            this.headerDock?.classList.add('w-28', 'md:w-40', 'opacity-100', 'pr-4', 'md:pr-6');
        } else {
            this.mainNav?.classList.add('bg-kbackground', 'py-3', 'md:py-4');
            this.mainNav?.classList.remove('bg-kbackground/80', 'backdrop-blur-md', 'py-2', 'md:py-2');
            this.headerDock?.classList.add('w-0', 'opacity-0');
            this.headerDock?.classList.remove('w-28', 'md:w-40', 'opacity-100', 'pr-4', 'md:pr-6');
        }
    }

    private updateHeroText(scrollY: number) {
        if (!this.textWrapper) return;
        const endPoint = 300;
        const progress = Math.min(1, Math.max(0, scrollY / endPoint));
        const moveX = scrollY * 0.5;
        const textOpacity = Math.max(0, 1 - (progress * 1.5));

        this.textWrapper.style.transform = `translateX(-${moveX}px)`;
        this.textWrapper.style.opacity = textOpacity.toString();
        this.textWrapper.style.pointerEvents = textOpacity <= 0.1 ? 'none' : 'auto';
    }

    private updateBackToTop(scrollY: number) {
        if (!this.backToTopBtn) return;
        if (scrollY > 500) {
            this.backToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
            this.backToTopBtn.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
        } else {
            this.backToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
            this.backToTopBtn.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
        }
    }
}
