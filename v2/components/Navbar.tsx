'use client';

import { useEffect, useState } from 'react';
import { nav } from '../lib/content';
import Logo from './Logo';
import BookCall from './BookCall';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: '-45% 0px -50% 0px',
    });
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);

  const current = nav.find((n) => n.id === active);

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="bar">
          <Logo onClick={() => setOpen(false)} uid="nav" />
          <nav className="nav-links" aria-label="Main">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''}>
                <small>{n.jp}</small>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="bar-cta">
            <BookCall className="btn btn-shu btn-sm" />
          </div>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* vertical section rail */}
      <aside className="rail" aria-hidden>
        <span className="rail-label">{current ? current.jp : '虹'}</span>
        <span className="rail-track">
          <span className="rail-fill" style={{ transform: `scaleY(${progress})` }} />
        </span>
        <span className="rail-dots">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} tabIndex={-1} title={n.label} />
          ))}
        </span>
      </aside>

      <div className={`menu ${open ? 'open' : ''}`}>
        <div className="menu-kanji" aria-hidden>
          虹
        </div>
        <nav aria-label="Mobile">
          {nav.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} style={{ transitionDelay: `${80 + i * 45}ms` }}>
              <span className="menu-jp">{n.jp}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <BookCall className="btn btn-shu btn-lg" />
      </div>
    </>
  );
}
