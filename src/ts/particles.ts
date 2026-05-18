// ============================================================
//  particles.ts — Canvas particle system with WebGL-like feel
// ============================================================

import type { Particle } from './types';

const PARTICLE_COLORS: string[] = [
  'rgba(255,107,43,',
  'rgba(45,143,255,',
  'rgba(255,45,85,',
  'rgba(0,212,255,',
];

const CONNECTION_DISTANCE = 120;
const MAX_PARTICLES       = 140;

export class ParticleSystem {
  private canvas:    HTMLCanvasElement;
  private ctx:       CanvasRenderingContext2D;
  private W:         number = 0;
  private H:         number = 0;
  private particles: Particle[] = [];
  private animId:    number = 0;
  private mouseX:    number = 0;
  private mouseY:    number = 0;

  constructor(canvasId: string) {
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    this.ctx    = this.canvas.getContext('2d')!;
  }

  public init(): void {
    this.resize();
    this.buildParticles();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    this.loop();
  }

  public destroy(): void {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', () => this.resize());
  }

  private resize(): void {
    this.W = this.canvas.width  = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
  }

  private buildParticles(): void {
    const count = Math.min(MAX_PARTICLES, Math.floor((this.W * this.H) / 14000));
    this.particles = Array.from({ length: count }, () => this.createParticle());
  }

  private createParticle(): Particle {
    return {
      x:            Math.random() * this.W,
      y:            Math.random() * this.H,
      vx:           (Math.random() - 0.5) * 0.3,
      vy:           (Math.random() - 0.5) * 0.3 - 0.1,
      size:         Math.random() * 1.8 + 0.4,
      alpha:        Math.random() * 0.5 + 0.1,
      currentAlpha: 0,
      life:         0,
      maxLife:      Math.random() * 400 + 200,
      color:        PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
    };
  }

  private resetParticle(p: Particle): void {
    const fresh = this.createParticle();
    Object.assign(p, fresh);
  }

  private updateParticle(p: Particle): void {
    p.x    += p.vx;
    p.y    += p.vy;
    p.life++;

    const t = p.life / p.maxLife;
    p.currentAlpha = p.alpha * (
      t < 0.1 ? t * 10 :
      t > 0.9 ? (1 - t) * 10 :
      1
    );

    const outOfBounds =
      p.x < -10 || p.x > this.W + 10 ||
      p.y < -10 || p.y > this.H + 10;

    if (p.life >= p.maxLife || outOfBounds) {
      this.resetParticle(p);
    }
  }

  private drawParticle(p: Particle): void {
    this.ctx.beginPath();
    this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    this.ctx.fillStyle = `${p.color}${p.currentAlpha})`;
    this.ctx.fill();
  }

  private drawConnections(): void {
    const { ctx, particles } = this;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const pi = particles[i];
        const pj = particles[j];
        const dx = pi.x - pj.x;
        const dy = pi.y - pj.y;
        const d  = Math.sqrt(dx * dx + dy * dy);

        if (d < CONNECTION_DISTANCE) {
          ctx.beginPath();
          ctx.moveTo(pi.x, pi.y);
          ctx.lineTo(pj.x, pj.y);
          ctx.strokeStyle = `rgba(255,107,43,${0.04 * (1 - d / CONNECTION_DISTANCE)})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  private drawMouseRepel(): void {
    // Subtle mouse interaction — particles near cursor get a slight push
    const REPEL_DIST = 80;
    this.particles.forEach(p => {
      const dx = p.x - this.mouseX;
      const dy = p.y - this.mouseY;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < REPEL_DIST) {
        const force = (REPEL_DIST - d) / REPEL_DIST;
        p.vx += (dx / d) * force * 0.08;
        p.vy += (dy / d) * force * 0.08;
        // Dampen
        p.vx *= 0.98;
        p.vy *= 0.98;
      }
    });
  }

  private loop(): void {
    this.ctx.clearRect(0, 0, this.W, this.H);
    this.drawConnections();
    this.drawMouseRepel();
    this.particles.forEach(p => {
      this.updateParticle(p);
      this.drawParticle(p);
    });
    this.animId = requestAnimationFrame(() => this.loop());
  }
}
