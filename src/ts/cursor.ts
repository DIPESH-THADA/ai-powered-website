// ============================================================
//  cursor.ts — Custom cursor with smooth lerp and states
// ============================================================

import type { MousePosition } from './types';

export class Cursor {
  private dot:   HTMLElement;
  private ring:  HTMLElement;
  private glow:  HTMLElement;

  private mouse: MousePosition = { x: 0, y: 0 };
  private ring_pos: MousePosition = { x: 0, y: 0 };

  private readonly LERP_FACTOR = 0.12;

  constructor() {
    this.dot  = document.getElementById('cursor-dot')!;
    this.ring = document.getElementById('cursor-ring')!;
    this.glow = document.getElementById('mouse-glow')!;
  }

  public init(): void {
    this.attachListeners();
    this.animate();
  }

  private lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  private animate(): void {
    this.ring_pos.x = this.lerp(this.ring_pos.x, this.mouse.x, this.LERP_FACTOR);
    this.ring_pos.y = this.lerp(this.ring_pos.y, this.mouse.y, this.LERP_FACTOR);

    this.dot.style.transform  = `translate(${this.mouse.x}px, ${this.mouse.y}px) translate(-50%, -50%)`;
    this.ring.style.transform = `translate(${this.ring_pos.x}px, ${this.ring_pos.y}px) translate(-50%, -50%)`;
    this.glow.style.transform = `translate(${this.mouse.x}px, ${this.mouse.y}px) translate(-50%, -50%)`;

    requestAnimationFrame(() => this.animate());
  }

  private attachListeners(): void {
    document.addEventListener('mousemove', (e: MouseEvent) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    // Hover state — any interactive element
    const interactors = document.querySelectorAll<HTMLElement>(
      '.hoverable, a, button, input, textarea, select'
    );
    interactors.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    // Click state
    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

    // Hide on touch
    document.addEventListener('touchstart', () => {
      this.dot.style.display  = 'none';
      this.ring.style.display = 'none';
      this.glow.style.display = 'none';
    }, { passive: true });
  }
}
