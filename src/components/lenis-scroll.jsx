import { useEffect } from 'react';
import Lenis from 'lenis';


export default function LenisScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            smoothTouch: false,
            anchors: true,
        });

        const raf = (time) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    // Inside your LenisScroll component
useEffect(() => {
    const handleAnchorClick = (e) => {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
            e.preventDefault();
            const id = target.getAttribute('href').slice(1);
            const element = document.getElementById(id);
            if (element) {
                lenis.scrollTo(element); // Assuming 'lenis' is your instance
            }
        }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
}, []);

    return null;
}
