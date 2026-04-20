import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const items = [
  {
    color: 'var(--c-cyan)',
    title: 'Connectivity',
    desc: 'Backup internet & power supply.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    )
  },
  {
    color: 'var(--c-orange)',
    title: 'Crowd Control',
    desc: 'Extra volunteers for crowd control.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    color: 'var(--c-green)',
    title: 'Tech Systems',
    desc: 'Pre-tested systems for hackathon & coding events.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    )
  },
  {
    color: 'var(--c-yellow)',
    title: 'Medical',
    desc: 'Emergency medical support.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        <path d="M8 14l2-2 2 2 4-4" />
      </svg>
    )
  }
];

export default function Risk() {
  return (
    <section className="section">
      <SectionHead num="// 05 — SAFETY">
        RISK <span className="accent accent--orange" data-text="MANAGEMENT">MANAGEMENT</span>
      </SectionHead>

      <div className="grid grid--4">
        {items.map((item, i) => (
          <Reveal as="article" className="risk" delay={0.1 + i * 0.1} key={item.title}>
            <div className="risk__icon" style={{ color: item.color }}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
