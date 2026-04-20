import { useEffect, useState } from 'react';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    document.addEventListener('scroll', onScroll, { passive: true });
    return () => document.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <a href="#home" className="nav__brand" aria-label="Tech Titans home">
        <svg viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" style={{ width: '40px', height: 'auto', color: '#fff' }}>
          <path d="M0,40 L40,0 H100 V45 H65 V100 H35 V42 H0 Z" />
          <path d="M52,40 L92,0 H152 V45 H117 V100 H87 V42 H52 Z" />
        </svg>
        <div className="nav__brand-text">
          <span>TECH <strong>TITANS</strong></span>
          <small>TECH CLUB</small>
        </div>
      </a>

      <nav className={`nav__links${open ? ' is-open' : ''}`} aria-label="Primary">
        <a href="#home" onClick={close}>Home</a>
        <a href="#about" onClick={close}>About</a>
        <a href="#events" onClick={close}>Events</a>
        <a href="#team" onClick={close}>Team</a>
        <a href="#contact" onClick={close}>Contact</a>
      </nav>

      <button
        className={`nav__toggle${open ? ' is-open' : ''}`}
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>
    </header>
  );
}
