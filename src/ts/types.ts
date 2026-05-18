// ============================================================
//  types.ts — Shared TypeScript interfaces and types
// ============================================================

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  currentAlpha: number;
  life: number;
  maxLife: number;
  color: string;
}

export interface MousePosition {
  x: number;
  y: number;
}

export interface CursorState {
  mouse: MousePosition;
  ring: MousePosition;
}

export interface LoaderOptions {
  messages: string[];
  onComplete: () => void;
}

export interface StatConfig {
  target: number;
  suffix: string;
  element: HTMLElement;
}

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string;
}

export interface LenisOptions {
  duration?: number;
  easing?: (t: number) => number;
  smooth?: boolean;
}

// Augment Window for external libraries
declare global {
  interface Window {
    gsap: typeof import('gsap').gsap;
    ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
    anime: typeof import('animejs');
    Lenis: typeof import('@studio-freight/lenis').default;
  }
}
