'use client';

import { useEffect, useRef } from 'react';

type Petal = { x: number; y: number; s: number; rot: number; vr: number; flip: number; vf: number; vy: number; sway: number; ph: number; a: number };

/** Draws one sakura petal (notched tip) into a 2D context, centred at 0,0 with size s. */
export function petalPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, -0.6 * s);
  ctx.bezierCurveTo(-0.25 * s, -1.05 * s, -0.95 * s, -0.55 * s, -0.55 * s, 0.25 * s);
  ctx.bezierCurveTo(-0.35 * s, 0.7 * s, -0.1 * s, 0.95 * s, 0, s);
  ctx.bezierCurveTo(0.1 * s, 0.95 * s, 0.35 * s, 0.7 * s, 0.55 * s, 0.25 * s);
  ctx.bezierCurveTo(0.95 * s, -0.55 * s, 0.25 * s, -1.05 * s, 0, -0.6 * s);
  ctx.closePath();
}

function makeSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.translate(32, 32);
  const grad = g.createLinearGradient(0, -30, 0, 30);
  grad.addColorStop(0, '#fff1f4');
  grad.addColorStop(0.55, '#f8c3cf');
  grad.addColorStop(1, '#ee96ab');
  g.fillStyle = grad;
  petalPath(g, 28);
  g.fill();
  g.strokeStyle = 'rgba(214, 110, 135, 0.35)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(0, 24);
  g.lineTo(0, -10);
  g.stroke();
  return c;
}

/** Sakura petals drifting across the whole page. Mouse movement creates wind. */
export default function SakuraField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const sprite = makeSprite();
    let w = 0, h = 0, dpr = 1;
    let petals: Petal[] = [];
    const wind = { x: 0, y: 0 };
    const mouse = { x: -999, y: -999, px: -999, py: -999 };

    const spawn = (top: boolean): Petal => ({
      x: Math.random() * w,
      y: top ? -20 - Math.random() * 80 : Math.random() * h,
      s: 7 + Math.random() * 9,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      flip: Math.random() * Math.PI * 2,
      vf: 0.02 + Math.random() * 0.04,
      vy: 0.45 + Math.random() * 0.8,
      sway: 0.4 + Math.random() * 0.9,
      ph: Math.random() * Math.PI * 2,
      a: 0.55 + Math.random() * 0.4,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const n = Math.min(34, Math.round(w / 48));
      petals = Array.from({ length: n }, () => spawn(false));
    };
    resize();

    const onMove = (e: PointerEvent) => {
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (mouse.px > -999) {
        wind.x += (mouse.x - mouse.px) * 0.004;
        wind.y += (mouse.y - mouse.py) * 0.002;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let raf = 0;
    let t = 0;
    const loop = () => {
      t += 0.016;
      wind.x *= 0.96;
      wind.y *= 0.96;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.1) {
          p.x += (dx / d) * (1 - d / 120) * 2.2;
          p.y += (dy / d) * (1 - d / 120) * 1.4;
        }
        p.x += Math.sin(t * p.sway + p.ph) * 0.6 + 0.25 + wind.x * 4;
        p.y += p.vy + wind.y * 2;
        p.rot += p.vr + wind.x * 0.02;
        p.flip += p.vf;
        if (p.y > h + 30 || p.x > w + 40 || p.x < -40) petals[i] = spawn(true);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(p.flip), 1);
        ctx.globalAlpha = p.a;
        ctx.drawImage(sprite, -p.s, -p.s, p.s * 2, p.s * 2);
        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="sakura-field" aria-hidden />;
}
