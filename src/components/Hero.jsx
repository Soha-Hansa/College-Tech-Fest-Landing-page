import { useEffect, useRef } from 'react';
import Reveal from './Reveal.jsx';
import MagneticButton from './MagneticButton.jsx';

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    let rafId;

    const onMove = (e) => {
      let clientX, clientY;
      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }
      if (clientX === undefined || clientY === undefined) return;

      const x = (clientX / window.innerWidth - 0.5) * 15;
      const y = (clientY / window.innerHeight - 0.5) * 15;
      
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    const handleOrientation = (event) => {
      let { gamma, beta } = event;
      if (gamma === null || beta === null) return;
      
      // Limit angles
      gamma = Math.max(-45, Math.min(45, gamma));
      beta = Math.max(-45, Math.min(45, beta));

      const x = (gamma / 45) * 15;
      const y = (beta / 45) * 15;
      
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <Reveal className="hero__tag">// 2026 EDITION</Reveal>

        <h1 className="hero__title" ref={titleRef}>
          <Reveal as="span" className="hero__line" delay={0.05} data-text="MEGA">MEGA</Reveal>
          <Reveal
            as="span"
            className="hero__line hero__line--accent"
            delay={0.15}
            data-text="TECH"
          >
            TECH
          </Reveal>
          <Reveal as="span" className="hero__line" delay={0.25} data-text="FEST">FEST</Reveal>
        </h1>

        <Reveal as="p" className="hero__sub" delay={0.45}>
          Organized by <em>Tech Titans</em> — FutureTech / AI &amp; Innovation
        </Reveal>

        <Reveal className="hero__cta" delay={0.6}>
          <MagneticButton href="#events" className="btn btn--primary">
            <span>Explore Events</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </MagneticButton>
          <MagneticButton href="#schedule" className="btn btn--ghost">
            <span>View Schedule</span>
          </MagneticButton>
        </Reveal>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>scroll</span>
        <div className="hero__scrollline" />
      </div>
    </section>
  );
}
