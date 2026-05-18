// ============================================================
//  main.ts — Application bootstrap
//  Orchestrates all modules with clean init sequence
// ============================================================

import { gsap }          from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

import { Loader }        from './loader';
import { ParticleSystem } from './particles';
import { Cursor }        from './cursor';
import { SmoothScroll }  from './smoothScroll';
import { Animations }    from './animations';
import { AnimeEffects }  from './animeEffects';

// Import styles (Webpack will process SCSS)
import '../scss/main.scss';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ── Module instances ─────────────────────────────────────────
const particles    = new ParticleSystem('bg-canvas');
const cursor       = new Cursor();
const smoothScroll = new SmoothScroll();
const animations   = new Animations();
const animeEffects = new AnimeEffects();

// ── App initialiser (called after loader exits) ───────────────
function initApp(): void {
  // Background particle system
  particles.init();

  // Custom cursor
  cursor.init();

  // Smooth scroll (Lenis + GSAP sync)
  try {
    smoothScroll.init();
  } catch (err) {
    console.warn('Lenis failed, using native scroll', err);
    // Fallback: basic nav scroll state
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('nav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // GSAP animations
  animations.init();
  animations.triggerSVGDraw();

  // Anime.js micro-interactions
  animeEffects.init();

  // Mobile touch: re-add hoverable listeners after DOM ready
  refreshInteractiveElements();
}

// ── Refresh cursor target list ────────────────────────────────
function refreshInteractiveElements(): void {
  // Re-run hover binding for dynamically added elements
  document.querySelectorAll<HTMLElement>(
    '.hoverable, a, button, input, textarea'
  ).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// ── Loader → App boot sequence ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const loader = new Loader({
    messages: [
      'Initializing',
      'Loading modules',
      'Calibrating AI',
      'Rendering universe',
      'Ready',
    ],
    onComplete: initApp,
  });

  loader.start();
});

// ── Hot module replacement (dev only) ────────────────────────
if (import.meta && (import.meta as unknown as { hot?: { accept: () => void } }).hot) {
  (import.meta as unknown as { hot: { accept: () => void } }).hot.accept();
}
