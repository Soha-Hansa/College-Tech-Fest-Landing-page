import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const items = [
  {
    label: 'EVENT NAME',
    value: 'TECH FAIR 2.0',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    )
  },
  {
    label: 'ORGANIZED BY',
    value: 'Tech Titans',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    label: 'MODE',
    value: (
      <>
        Offline <small>(with online components if needed)</small>
      </>
    ),
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    )
  },
  {
    label: 'THEME',
    value: 'FutureTech / AI & Innovation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    )
  }
];

export default function Overview() {
  return (
    <section id="events" className="section">
      <SectionHead num="// 02 — OVERVIEW">
        OVERVIEW OF THE <span className="accent accent--cyan" data-text="EVENT">EVENT</span>
      </SectionHead>

      <div className="grid grid--4">
        {items.map((item, i) => (
          <Reveal className="info" delay={0.1 + i * 0.1} key={item.label}>
            <div className="info__corner" />
            <div className="info__head">
              {item.icon}
              <span className="info__label">{item.label}</span>
            </div>
            <div className="info__value">{item.value}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
