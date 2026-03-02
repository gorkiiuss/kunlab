import { atom } from 'nanostores';

export const scrollY = atom<number>(typeof window !== 'undefined' ? window.scrollY : 0);
export const scrollDirection = atom<'up' | 'down'>('down');
export const isScrolling = atom<boolean>(false);

if (typeof window !== 'undefined') {
    let lastScrollY = window.scrollY;
    let scrollTimeout: number;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        scrollY.set(currentScrollY);
        scrollDirection.set(currentScrollY > lastScrollY ? 'down' : 'up');
        isScrolling.set(true);

        lastScrollY = currentScrollY;

        window.clearTimeout(scrollTimeout);
        scrollTimeout = window.setTimeout(() => {
            isScrolling.set(false);
        }, 150);
    }, { passive: true });
}
