'use client';

import { useEffect, useRef } from 'react';
import { petalPath } from './SakuraField';

type Bit = { x: number; y: number; vx: number; vy: number; rot: number; vr: number; life: number; max: number; size: number; kind: 'spark' | 'petal'; color: string };

const GOLDS = ['#f3d58a', '#c9a55a', '#fff3cf', '#e8c26e'];
const PINKS = ['#f8c3cf', '#f4a6b8', '#ffe4ea'];

function draw(ctx: CanvasRenderingContext2D, b: Bit) {
  const k = b.life / b.max;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.rot);
  ctx.globalAlpha = Math.min(1, k * 1.6);
  ctx.fillStyle = b.color;
  if (b.kind === 'spark') {
    const s = b.size * (0.35 + k * 0.65);
    ctx.shadowColor = '#f3d58a';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(0, 0, s, 0);
    ctx.quadraticCurveTo(0, 0, 0, s);
    ctx.quadraticCurveTo(0, 0, -s, 0);
    ctx.quadraticCurveTo(0, 0, 0, -s);
    ctx.fill();
  } else {
    ctx.scale(Math.cos(b.rot * 3), 1);
    petalPath(ctx, b.size);
    ctx.fill();
  }
  ctx.restore();
}

/** Vermilion ring cursor with bilingual labels, plus a gold-sparkle and petal trail. */
export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('custom-cursor');
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    const dot = dotRef.current!;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };
    resize();

    const m = { x: -100, y: -100 };
    const p = { x: -100, y: -100 };
    const last = { x: 0, y: 0 };
    const bits: Bit[] = [];
    const spawn = (x: number, y: number, power: number, kind: Bit['kind']) => {
      if (reduced || bits.length > 220) return;
      const max = kind === 'petal' ? 70 + Math.random() * 40 : 35 + Math.random() * 25;
      const a = Math.random() * Math.PI * 2;
      const sp = Math.random() * power;
      bits.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - (kind === 'petal' ? power * 0.25 : 0.4),
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.12,
        life: max, max,
        size: kind === 'petal' ? 5 + Math.random() * 4 : 3 + Math.random() * 5,
        kind,
        color: kind === 'petal' ? PINKS[(Math.random() * PINKS.length) | 0] : GOLDS[(Math.random() * GOLDS.length) | 0],
      });
    };

    const onMove = (e: PointerEvent) => {
      m.x = e.clientX;
      m.y = e.clientY;
      dot.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      root.classList.add('cursor-on');
      if (Math.hypot(m.x - last.x, m.y - last.y) > 12) {
        spawn(m.x, m.y, 1, 'spark');
        if (Math.random() < 0.18) spawn(m.x, m.y, 1, 'petal');
        last.x = m.x;
        last.y = m.y;
      }
    };
    const onOver = (e: Event) => {
      const t = (e.target as Element | null)?.closest?.('[data-cursor], a, button, summary, input, textarea, label');
      const text = t?.getAttribute('data-cursor') || '';
      ring.classList.toggle('is-hover', !!t);
      ring.classList.toggle('has-label', !!text);
      label.textContent = text;
    };
    const onDown = () => {
      ring.classList.add('is-down');
      for (let i = 0; i < 16; i++) spawn(m.x, m.y, 4.5, 'petal');
      for (let i = 0; i < 22; i++) spawn(m.x, m.y, 6, 'spark');
    };
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => root.classList.remove('cursor-on');

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);

    let raf = 0;
    const loop = () => {
      p.x += (m.x - p.x) * 0.16;
      p.y += (m.y - p.y) * 0.16;
      ring.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.kind === 'petal') {
          b.vy += 0.03;
          b.vx = b.vx * 0.97 + Math.sin(b.life * 0.08) * 0.08;
        } else {
          b.vy += 0.05;
          b.vx *= 0.96;
        }
        b.rot += b.vr;
        if (--b.life <= 0) bits.splice(i, 1);
        else draw(ctx, b);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('custom-cursor', 'cursor-on');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="trail-canvas" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden>
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  );
}
