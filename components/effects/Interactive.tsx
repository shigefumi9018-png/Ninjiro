'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Adds `.in` to every `.reveal` element as it scrolls into view. */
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** 3D tilt card with a moving glare highlight. */
export function Tilt({ children, className = '', max = 12 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current!;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <span className="tilt-glare" aria-hidden />
    </div>
  );
}

/** Number that counts up when it scrolls into view. */
export function Counter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 2000;
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setShown(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Typewriter that cycles through phrases. */
export function RotatingWords({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    let i = 0;
    let len = words[0].length;
    let deleting = true;
    let pause = 28;
    const id = setInterval(() => {
      if (pause > 0) {
        pause--;
        return;
      }
      const word = words[i];
      if (deleting) {
        len--;
        if (len <= 0) {
          deleting = false;
          i = (i + 1) % words.length;
        }
      } else {
        len++;
        if (len >= words[i].length) {
          deleting = true;
          pause = 32;
        }
      }
      setText((deleting ? word : words[i]).slice(0, Math.max(0, len)));
    }, 60);
    return () => clearInterval(id);
  }, [words]);
  return (
    <span className="typed">
      <span className="grad-text">{text}</span>
      <span className="caret" aria-hidden />
    </span>
  );
}

/** Button/element that is pulled towards the cursor. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="magnetic"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        ref.current!.style.transform = `translate(${x}px, ${y}px)`;
      }}
      onMouseLeave={() => (ref.current!.style.transform = '')}
    >
      {children}
    </span>
  );
}
