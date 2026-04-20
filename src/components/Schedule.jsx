import { useState } from 'react';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

const tabs = [
  {
    key: 'flagship',
    label: 'Flagship',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    ),
    rows: ['24 Hour Hackathon', 'Robot Exhibition Show', 'Shark Tank 2.0']
  },
  {
    key: 'quiz',
    label: 'Quiz',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    rows: ['Tech Quiz']
  },
  {
    key: 'engagement',
    label: 'Engagement',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 3h12l4 6-10 12L2 9z" />
      </svg>
    ),
    rows: [
      'BGMI',
      'Valorant',
      'Subway Sufers (only for Girls)',
      'E-Football',
      'Free Fire',
      'Robotics Fashion Show'
    ]
  }
];

export default function Schedule() {
  const [active, setActive] = useState('flagship');
  const activeTab = tabs.find((t) => t.key === active);

  return (
    <section id="schedule" className="section">
      <SectionHead num="// 03 — SCHEDULE">
        EVENT <span className="accent accent--orange" data-text="SCHEDULE">SCHEDULE</span>
      </SectionHead>

      <Reveal className="tabs" delay={0.2}>
        <div className="tabs__nav" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab${active === tab.key ? ' is-active' : ''}`}
              data-tab={tab.key}
              role="tab"
              aria-selected={active === tab.key}
              onClick={() => setActive(tab.key)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="tabs__panels">
          <div className="panel is-active" data-panel={activeTab.key} role="tabpanel" key={activeTab.key}>
            {activeTab.rows.map((title, i) => (
              <div className="row" key={title}>
                <span className="row__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="row__title">{title}</span>
                <span className="row__arrow">›</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
