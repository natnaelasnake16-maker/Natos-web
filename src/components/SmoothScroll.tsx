import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });

    // Wire Lenis directly into GSAP ticker — this is the correct integration
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger in sync with every Lenis scroll event
    lenis.on('scroll', () => ScrollTrigger.update());

    // Refresh ScrollTrigger once Lenis has initialized and layout is stable
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 200);

    // Also refresh after loader finishes (hero entrance completes)
    const handleLoaderDone = () => {
      setTimeout(() => ScrollTrigger.refresh(true), 150);
    };
    window.addEventListener('loaderFinished', handleLoaderDone);

    // Smooth scroll for anchor nav links
    const handleNavClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a');
      if (a && a.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href')!) as HTMLElement;
        if (target) lenis.scrollTo(target, { offset: -80 });
      }
    };
    document.addEventListener('click', handleNavClick);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('loaderFinished', handleLoaderDone);
      document.removeEventListener('click', handleNavClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
