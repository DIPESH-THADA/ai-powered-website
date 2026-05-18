// ============================================================
//  animations.ts — GSAP hero, scroll-reveal, magnetic, parallax
// ============================================================

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export class Animations {

  public init(): void {
    this.heroIntro();
    this.scrollReveal();
    this.magneticButtons();
    this.parallaxElements();
    this.statsCounters();
  }

  // ── Hero intro sequence ──────────────────────────────────
  private heroIntro(): void {
    const tl = gsap.timeline({ delay: 0.15 });

    tl.to('#hero-badge', {
      opacity: 1, y: 0,
      duration: 0.9, ease: 'power3.out',
    });

    tl.to('.hero-title .word', {
      y: 0,
      duration: 1.1, ease: 'power4.out',
      stagger: 0.12,
    }, '-=0.4');

    tl.to(['#hero-sub', '#hero-ctas'], {
      opacity: 1, y: 0,
      duration: 0.9, ease: 'power3.out',
      stagger: 0.15,
    }, '-=0.5');

    tl.to('#hero-scroll', {
      opacity: 1,
      duration: 0.8, ease: 'power2.out',
    }, '-=0.3');
  }

  // ── Generic scroll-triggered reveals ────────────────────
  private scrollReveal(): void {
    // Fade-up
    gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0,
        duration: 1, ease: 'power3.out',
        scrollTrigger: {
          trigger: el, start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // From left
    gsap.utils.toArray<HTMLElement>('.reveal-left').forEach(el => {
      gsap.to(el, {
        opacity: 1, x: 0,
        duration: 1.1, ease: 'power3.out',
        scrollTrigger: {
          trigger: el, start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // From right
    gsap.utils.toArray<HTMLElement>('.reveal-right').forEach(el => {
      gsap.to(el, {
        opacity: 1, x: 0,
        duration: 1.1, ease: 'power3.out',
        scrollTrigger: {
          trigger: el, start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Scale in
    gsap.utils.toArray<HTMLElement>('.reveal-scale').forEach(el => {
      gsap.to(el, {
        opacity: 1, scale: 1,
        duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: el, start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Timeline items staggered
    gsap.utils.toArray<HTMLElement>('.tl-item').forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        duration: 0.9, ease: 'power2.out',
        delay: i * 0.05,
        scrollTrigger: {
          trigger: el, start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });

    // Feature cards batch
    ScrollTrigger.batch('.feature-card', {
      start: 'top 90%',
      onEnter: (els) => gsap.to(els, {
        opacity: 1, y: 0,
        duration: 0.85, ease: 'power3.out',
        stagger: 0.1,
      }),
    });

    // Pricing cards batch
    ScrollTrigger.batch('.pricing-card', {
      start: 'top 90%',
      onEnter: (els) => gsap.to(els, {
        opacity: 1, y: 0,
        duration: 0.9, ease: 'power3.out',
        stagger: 0.12,
      }),
    });
  }

  // ── Animated counters ────────────────────────────────────
  private statsCounters(): void {
    gsap.utils.toArray<HTMLElement>('.stat-num').forEach(el => {
      const target  = parseFloat(el.dataset['target'] ?? '0');
      const suffix  = el.dataset['suffix'] ?? '';
      const isFloat = String(target).includes('.');

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2.2, ease: 'power2.out',
            onUpdate: () => {
              el.textContent = isFloat
                ? obj.val.toFixed(1) + suffix
                : Math.floor(obj.val) + suffix;
            },
          });
        },
      });
    });
  }

  // ── Magnetic button effect ───────────────────────────────
  private magneticButtons(): void {
    const STRENGTH = 0.35;
    const ELASTIC  = { ease: 'elastic.out(1, 0.4)', duration: 0.6 };

    document.querySelectorAll<HTMLElement>('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e: MouseEvent) => {
        const r   = btn.getBoundingClientRect();
        const dx  = e.clientX - (r.left + r.width  / 2);
        const dy  = e.clientY - (r.top  + r.height / 2);
        gsap.to(btn, {
          x: dx * STRENGTH,
          y: dy * STRENGTH,
          duration: 0.35,
          ease: 'power2.out',
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, ...ELASTIC });
      });
    });
  }

  // ── Parallax elements ────────────────────────────────────
  private parallaxElements(): void {
    // Hero orbs slow parallax
    gsap.utils.toArray<HTMLElement>('.hero-orb').forEach((orb, i) => {
      gsap.to(orb, {
        y: -80 - i * 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top', end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Dashboard HUD soft parallax
    const hud = document.querySelector<HTMLElement>('.hud-panel');
    if (hud) {
      gsap.to(hud, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '#dashboard',
          start: 'top bottom', end: 'bottom top',
          scrub: 1,
        },
      });
    }

    // Section titles subtle scroll drift
    gsap.utils.toArray<HTMLElement>('.section-title').forEach(el => {
      gsap.fromTo(el,
        { y: 20 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom', end: 'bottom top',
            scrub: 1.5,
          },
        }
      );
    });
  }

  // ── SVG path draw on scroll ──────────────────────────────
  public triggerSVGDraw(): void {
    ScrollTrigger.create({
      trigger: '#about',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        const paths = document.querySelectorAll<SVGPathElement>('.svg-line-path');
        paths.forEach(p => {
          p.style.animation = 'none';
          void p.getBoundingClientRect(); // force reflow
          p.style.animation = '';
        });
      },
    });
  }
}
