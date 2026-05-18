// ============================================================
//  smoothScroll.ts — Lenis cinematic scroll + GSAP integration
// ============================================================

import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export class SmoothScroll {
  private lenis!: Lenis;

  public init(): void {
    this.lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // RAF loop
    const raf = (time: number): void => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Sync GSAP ScrollTrigger with Lenis
    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time: number) => this.lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Nav scrolled state
    this.lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      const nav = document.getElementById('nav');
      if (nav) nav.classList.toggle('scrolled', scroll > 60);
    });

    // Smooth anchor links
    this.initAnchorLinks();
  }

  private initAnchorLinks(): void {
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const href   = anchor.getAttribute('href');
        if (!href) return;
        const target = document.querySelector<HTMLElement>(href);
        if (target) {
          this.lenis.scrollTo(target, { offset: -80, duration: 1.6 });
        }
      });
    });
  }

  public scrollTo(target: HTMLElement | string, options = {}): void {
    this.lenis?.scrollTo(target, options);
  }

  public destroy(): void {
    this.lenis?.destroy();
  }
}
