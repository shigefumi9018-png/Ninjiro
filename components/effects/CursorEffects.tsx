'use client';

import { useEffect, useRef } from 'react';

type Sparkle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; rot: number; vr: number; color: string };

const COLORS = ['#ff2e93', '#8b5cf6', '#00c2ff', '#ffd60a', '#ff8a00', '#a3ff12'];
const INTERACTIVE = 'a, button, [data-cursor], summary, input, textarea, select, label';

function drawSparkle(ctx: CanvasRenderingContext2D, s: Sparkle) {
  const r = s.size * (s.life / s.max);
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.rot);
  ctx.globalAlpha = Math.min(1, (s.life / s.max) * 1.4);
  ctx.fillStyle = s.color;
  ctx.shadowColor = s.color;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fill();
  ctx.restore();
}

export default function CursorEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('has-cursor');

    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();

    const mouse = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200 };
    const last = { x: -200, y: -200 };
    const sparkles: Sparkle[] = [];

    const spawn = (x: number, y: number, speed = 1.2) => {
      if (reduced || sparkles.length > 220) return;
      const max = 40 + Math.random() * 30;
      sparkles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 2 * speed,
        vy: (Math.random() - 0.5) * 2 * speed - 0.6,
        life: max,
        max,
        size: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.15,
        color: COLORS[(Math.random() * COLORS.length) | 0],
      });
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      root.classList.add('cursor-visible');
      const dist = Math.hypot(mouse.x - last.x, mouse.y - last.y);
      if (dist > 10) {
        const n = Math.min(3, Math.floor(dist / 14) + 1);
        for (let i = 0; i < n; i++) spawn(mouse.x, mouse.y);
        last.x = mouse.x;
        last.y = mouse.y;
      }
    };
    const onDown = () => {
      ring.classList.add('press');
      for (let i = 0; i < 26; i++) spawn(mouse.x, mouse.y, 4.5);
    };
    const onUp = () => ring.classList.remove('press');
    const onOver = (e: Event) => {
      const t = e.target as Element | null;
      ring.classList.toggle('hover', !!t?.closest?.(INTERACTIVE));
    };
    const onLeave = () => root.classList.remove('cursor-visible');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);

    let raf = 0;
    const tick = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.045;
        s.vx *= 0.98;
        s.rot += s.vr;
        s.life -= 1;
        if (s.life <= 0) sparkles.splice(i, 1);
        else drawSparkle(ctx, s);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor', 'cursor-visible');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="sparkle-canvas" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}
