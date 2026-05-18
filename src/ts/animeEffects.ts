// ============================================================
//  animeEffects.ts — Anime.js powered micro-interactions
// ============================================================

import anime from 'animejs';

export class AnimeEffects {

  public init(): void {
    this.radarBlips();
    this.cardMouseGlow();
    this.formFocusEffects();
    this.navCtaShimmer();
    this.contactFormSubmit();
  }

  // ── Radar live blips ─────────────────────────────────────
  private radarBlips(): void {
    const container = document.querySelector<HTMLElement>('.radar-container');
    if (!container) return;

    const addBlip = (): void => {
      const blip = document.createElement('div');
      blip.style.cssText = `
        position: absolute;
        width: ${4 + Math.random() * 6}px;
        height: ${4 + Math.random() * 6}px;
        top: ${20 + Math.random() * 60}%;
        left: ${20 + Math.random() * 60}%;
        border-radius: 50%;
        background: rgba(0, 212, 255, 0.9);
        box-shadow: 0 0 8px #00d4ff;
        opacity: 0;
        pointer-events: none;
      `;
      container.appendChild(blip);

      anime({
        targets: blip,
        opacity: [0, 1, 0],
        scale:   [0.5, 1.3, 1],
        duration: 2500,
        easing: 'easeInOutSine',
        complete: () => blip.remove(),
      });
    };

    // Initial burst
    for (let i = 0; i < 3; i++) {
      setTimeout(addBlip, i * 400);
    }

    // Interval
    setInterval(addBlip, 1200);
  }

  // ── Card mouse-follow radial glow ─────────────────────────
  private cardMouseGlow(): void {
    const cards = document.querySelectorAll<HTMLElement>(
      '.feature-card, .pricing-card, .testimonial-card'
    );

    cards.forEach(card => {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const r   = card.getBoundingClientRect();
        const x   = ((e.clientX - r.left) / r.width)  * 100;
        const y   = ((e.clientY - r.top)  / r.height) * 100;
        card.style.background =
          `radial-gradient(ellipse at ${x}% ${y}%, rgba(255,107,43,0.05), rgba(10,10,15,0.7))`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.background = '';
      });
    });
  }

  // ── Form field focus animations ──────────────────────────
  private formFocusEffects(): void {
    const inputs = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      '.form-input, .form-textarea'
    );

    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        anime({
          targets: input,
          duration: 300,
          easing: 'easeOutQuad',
        });
        // Label lift effect
        const label = input.previousElementSibling as HTMLElement;
        if (label?.classList.contains('form-label')) {
          anime({
            targets: label,
            color: ['rgba(240,240,248,0.18)', '#ff6b2b'],
            duration: 250,
            easing: 'easeOutQuad',
          });
        }
      });

      input.addEventListener('blur', () => {
        const label = input.previousElementSibling as HTMLElement;
        if (label?.classList.contains('form-label')) {
          anime({
            targets: label,
            color: ['#ff6b2b', 'rgba(240,240,248,0.18)'],
            duration: 300,
            easing: 'easeOutQuad',
          });
        }
      });
    });
  }

  // ── Nav CTA shimmer pulse ────────────────────────────────
  private navCtaShimmer(): void {
    const cta = document.querySelector<HTMLElement>('.nav-cta');
    if (!cta) return;

    const pulse = (): void => {
      anime({
        targets: cta,
        boxShadow: [
          '0 0 24px rgba(255,107,43,0.35)',
          '0 0 48px rgba(255,107,43,0.65)',
          '0 0 24px rgba(255,107,43,0.35)',
        ],
        duration: 1800,
        easing: 'easeInOutSine',
        complete: () => setTimeout(pulse, 3000),
      });
    };

    setTimeout(pulse, 2000);
  }

  // ── Contact form submit feedback ─────────────────────────
  private contactFormSubmit(): void {
    const form   = document.getElementById('contact-form') as HTMLFormElement | null;
    const submit = document.querySelector<HTMLButtonElement>('.form-submit');
    if (!form || !submit) return;

    form.addEventListener('submit', (e: Event) => {
      e.preventDefault();
      const originalText = submit.textContent ?? 'Send Message';

      // Bounce press
      anime({
        targets: submit,
        scale: [1, 0.94, 1],
        duration: 300,
        easing: 'easeOutBack',
      });

      // Success state
      setTimeout(() => {
        submit.textContent         = 'Message Sent ✓';
        submit.style.background    = 'linear-gradient(135deg, #22c55e, #16a34a)';
        submit.style.boxShadow     = '0 0 32px rgba(34,197,94,0.4)';

        anime({
          targets: submit,
          scale: [0.98, 1],
          duration: 400,
          easing: 'easeOutBack',
        });

        // Reset after 3s
        setTimeout(() => {
          submit.textContent      = originalText;
          submit.style.background = '';
          submit.style.boxShadow  = '';
        }, 3000);
      }, 300);
    });
  }

  // ── Stagger animate an element list ─────────────────────
  public staggerIn(selector: string, delay: number = 0): void {
    anime({
      targets: selector,
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 700,
      delay: anime.stagger(80, { start: delay }),
      easing: 'easeOutCubic',
    });
  }
}
