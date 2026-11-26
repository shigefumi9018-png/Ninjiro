'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const ToriiSceneLazy = dynamic(() => import('./ToriiScene'), {
  ssr: false,
  loading: () => <div className="scene-loading">読み込み中 · Loading</div>,
});

/** Adds `.in` to `.rv` elements as they enter the viewport. */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 2200);
        setN(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {Math.round(n)}
      {suffix}
    </span>
  );
}

/** Cycling phrase that slides up with an ink-wipe underline. */
export function WordFlip({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="flip-words" aria-live="polite">
      <span key={i} className="flip-word">
        {words[i]}
      </span>
    </span>
  );
}

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="magnetic"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
      }}
      onMouseLeave={() => (ref.current!.style.transform = '')}
    >
      {children}
    </span>
  );
}

export function Tilt({ children, className = '', max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={(e) => {
        const el = ref.current!;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${(py - 0.5) * -max}deg`);
        el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
      }}
      onMouseLeave={() => {
        ref.current!.style.setProperty('--rx', '0deg');
        ref.current!.style.setProperty('--ry', '0deg');
      }}
    >
      {children}
    </div>
  );
}

/** Pins the section and turns vertical scrolling into horizontal movement (desktop only). */
export function HorizontalScroll({ children, className = '' }: { children: ReactNode; className?: string }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    let dist = 0;
    const onScroll = () => {
      if (!mq.matches || dist <= 0) return;
      const top = section.current!.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / dist));
      track.current!.style.transform = `translate3d(${-p * dist}px,0,0)`;
      bar.current!.style.transform = `scaleX(${p})`;
    };
    const measure = () => {
      if (!mq.matches) {
        section.current!.style.height = '';
        track.current!.style.transform = '';
        return;
      }
      dist = track.current!.scrollWidth - window.innerWidth;
      section.current!.style.height = `${window.innerHeight + Math.max(0, dist)}px`;
      onScroll();
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div ref={section} className={`hs ${className}`}>
      <div className="hs-sticky">
        <div ref={track} className="hs-track">
          {children}
        </div>
        <span className="hs-bar">
          <span ref={bar} />
        </span>
      </div>
    </div>
  );
}

/** Exposes how far the element has been scrolled through as the CSS variable --p (0 → 1). */
export function ScrollProgress({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.65 - r.top) / r.height));
      el.style.setProperty('--p', p.toFixed(3));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Card that flips in 3D on hover (desktop) or tap (touch). */
export function FlipCard({ front, back, className = '' }: { front: ReactNode; back: ReactNode; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className={`flip ${flipped ? 'flipped' : ''} ${className}`}
      onClick={(e) => {
        if ((e.target as Element).closest('button, a')) return;
        setFlipped((f) => !f);
      }}
      data-cursor="めくる Flip"
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">{front}</div>
        <div className="flip-face flip-back">{back}</div>
      </div>
    </div>
  );
}
