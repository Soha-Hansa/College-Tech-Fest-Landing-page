import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const teams = [
  {
    color: 'var(--c-yellow)',

    title: 'Core Committee',
    desc: 'Overall planning, coordination, and final decision-making.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 20h20M5 20V10l7-5 7 5v10M9 20v-6h6v6" />
      </svg>
    )
  },
  {
    color: 'var(--c-cyan)',
    title: 'Sponsorship Team',
    desc: 'Outreach, pitching, and managing sponsor relationships.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  },
  {
    color: 'var(--c-orange)',

    title: '  Social Media',
    desc: 'Reels, Banner , posters, content, and promotions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="m2 12 10 4 10-4M12 2v10" />
      </svg>
    )
  },
  {
    color: 'var(--c-green)',
    title: 'Volunteers',
    desc: 'Handling all the physical work on the event day',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  },

];

export default function Team() {
  return (
    <section id="team" className="section">
      <SectionHead num="// 06 — TEAM">
        TEAM <span className="accent accent--magenta" data-text="STRUCTURE">STRUCTURE</span>
      </SectionHead>

      <div className="grid grid--3">
        {teams.map((team, i) => (
          <Reveal as="article" className="team-card" delay={0.1 + i * 0.1} key={team.title}>
            <div className="team-card__top">
              <div className="team-card__icon" style={{ color: team.color }}>{team.icon}</div>
              <span className="team-card__members">{team.members}</span>
            </div>
            <h3>{team.title}</h3>
            <p>{team.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
