import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const items = [
  {
    tone: 'cyan',
    title: 'Innovation',
    desc: 'Promote innovation, coding, and technical skills among students.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 2v2M15 2v2M9 20v2M15 20v2M20 9h2M20 15h2M2 9h2M2 15h2" />
      </svg>
    )
  },
  {
    tone: 'green',
    title: 'Hands-On',
    desc: 'Provide hands-on experience through competitions and workshops.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    )
  },
  {
    tone: 'cyan',
    title: 'Visibility',
    desc: "Enhance the college's reputation and visibility.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  },
  {
    tone: 'magenta',
    title: 'Gaming',
    desc: 'Experience competitive gaming and e-sports excellence.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="6" y1="12" x2="10" y2="12" />
        <line x1="8" y1="10" x2="8" y2="14" />
        <rect x="15" y="13" width="2" height="2" />
        <rect x="17" y="11" width="2" height="2" />
        <path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  }
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHead num="// 01 — ABOUT">
        ALL ABOUT OUR <span className="accent accent--orange" data-text="TECH FEST">TECH FEST</span>
      </SectionHead>

      <div className="grid grid--2">
        {items.map((item, i) => (
          <Reveal as="article" className="feature" delay={0.1 + i * 0.1} key={item.title}>
            <div className={`feature__icon feature__icon--${item.tone}`}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
