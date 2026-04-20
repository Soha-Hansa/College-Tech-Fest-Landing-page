import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

export default function Approval() {
  return (
    <section className="section">
      <SectionHead num="// 08 — APPROVAL">
        REQUEST FOR <span className="accent accent--cyan" data-text="APPROVAL">APPROVAL</span>
      </SectionHead>

      <div className="grid grid--2">
        <Reveal className="approval-content" delay={0.1}>
          <p className="approval-lead">
            We kindly request approval and support from the institution for:
          </p>
          <ul className="approval-list">
            <li>Budget allocation (partial/full)</li>
            <li>Venue &amp; infrastructure</li>
            <li>Official permission to conduct the event</li>
          </ul>
        </Reveal>

        <Reveal className="approval-graphic" delay={0.3}>
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--c-cyan)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="var(--c-magenta)" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* Outer Hexagon */}
            <path d="M100 10 L180 50 L180 150 L100 190 L20 150 L20 50 Z" stroke="var(--c-cyan)" strokeWidth="1" strokeDasharray="4 4" className="spin-slow" />
            {/* Middle Hexagon */}
            <path d="M100 25 L165 60 L165 140 L100 175 L35 140 L35 60 Z" stroke="url(#hexGrad)" strokeWidth="2.5" opacity="0.6" />
            {/* Inner fill */}
            <path d="M100 40 L150 70 L150 130 L100 160 L50 130 L50 70 Z" fill="rgba(46, 230, 255, 0.05)" stroke="var(--c-cyan)" strokeWidth="1" />
            {/* Center node */}
            <circle cx="100" cy="100" r="14" fill="var(--c-cyan)" opacity="0.8" />
            <circle cx="100" cy="100" r="30" stroke="var(--c-magenta)" strokeWidth="1.5" strokeDasharray="4 6" className="spin-fast-reverse" />
            
            {/* Connecting lines */}
            <line x1="100" y1="100" x2="165" y2="60" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="100" x2="35" y2="140" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="100" x2="150" y2="130" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="100" x2="50" y2="70" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="100" x2="100" y2="25" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="100" x2="100" y2="175" stroke="var(--c-cyan)" strokeWidth="1.5" opacity="0.5" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
