// ============================================================
//  loader.ts — Cinematic loading screen controller
// ============================================================

import { gsap } from 'gsap';
import type { LoaderOptions } from './types';

export class Loader {
  private loaderEl:  HTMLElement;
  private barEl:     HTMLElement;
  private textEl:    HTMLElement;
  private messages:  string[];
  private onComplete: () => void;
  private progress:  number = 0;
  private msgIdx:    number = 0;

  constructor(options: LoaderOptions) {
    this.messages   = options.messages;
    this.onComplete = options.onComplete;

    this.loaderEl = document.getElementById('loader')    as HTMLElement;
    this.barEl    = document.getElementById('loader-bar') as HTMLElement;
    this.textEl   = document.getElementById('loader-text') as HTMLElement;
  }

  public start(): void {
    this.tick();
  }

  private tick(): void {
    this.progress += Math.random() * 18 + 4;
    if (this.progress > 100) this.progress = 100;

    this.barEl.style.width   = `${this.progress}%`;
    this.msgIdx               = Math.min(
      Math.floor(this.progress / 25),
      this.messages.length - 1
    );
    this.textEl.textContent  = this.messages[this.msgIdx];

    if (this.progress < 95) {
      setTimeout(() => this.tick(), 120 + Math.random() * 160);
    } else {
      this.progress = 100;
      this.barEl.style.width = '100%';
      this.textEl.textContent = this.messages[this.messages.length - 1];
      setTimeout(() => this.hide(), 500);
    }
  }

  private hide(): void {
    gsap.to(this.loaderEl, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      onComplete: () => {
        this.loaderEl.style.display = 'none';
        this.onComplete();
      },
    });
  }
}
