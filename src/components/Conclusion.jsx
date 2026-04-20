import Reveal from './Reveal.jsx';

export default function Conclusion() {
  return (
    <section className="conclusion">
      <div className="conclusion__inner">
        <Reveal className="conclusion__top" delay={0.1}>
          <div className="conclusion__star">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2v20M2 12h20M5.64 5.64l12.72 12.72M5.64 18.36l12.72-12.72" />
            </svg>
          </div>
          <h2 className="conclusion__title">CONCLUSION</h2>
        </Reveal>

        <Reveal className="conclusion__box" delay={0.3}>
          <div className="conclusion__corner conclusion__corner--tl" />
          <div className="conclusion__corner conclusion__corner--tr" />
          <div className="conclusion__corner conclusion__corner--bl" />
          <div className="conclusion__corner conclusion__corner--br" />
          
          <p className="conclusion__text">
            The <span className="accent accent--cyan">2026 Mega Tech Fest</span> will be a major step toward building a strong 
            technical culture in our college. With proper support, this event can become 
            a <span className="accent accent--magenta">flagship annual fest</span> representing innovation and excellence.
          </p>
        </Reveal>

        <div className="conclusion__outro">
          <Reveal className="conclusion__thanks" delay={0.5}>
            THANK <span className="glow-text">YOU</span>
          </Reveal>
          <Reveal className="conclusion__brand" delay={0.6}>
            TECH TITANS — 2026
          </Reveal>
        </div>
      </div>
    </section>
  );
}
