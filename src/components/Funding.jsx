import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';

export default function Funding() {
  return (
    <section className="section">
      <SectionHead num="// 07 — FUNDING">
        FUNDING <span className="accent accent--yellow" data-text="PLAN">PLAN</span>
      </SectionHead>

      <div className="grid grid--2">
        {/* Left Column */}
        <Reveal className="funding-left" delay={0.1}>
          <h3>OBJECTIVE</h3>
          <p>We aim to reduce the financial burden on the institution through strategic funding approaches.</p>
          <div className="funding-target">
            <div className="funding-target__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <div>
              <span className="funding-target__label">College Funded</span>
              <span className="funding-target__value">upto ₹2L Only</span>
            </div>
          </div>
        </Reveal>

        {/* Right Column */}
        <div className="funding-items">
          <Reveal className="funding-item" delay={0.2}>
            <div className="feature__icon feature__icon--cyan">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                <path d="m14 14 2 2a1 1 0 1 0 3-3l-3.87-3.87a1 1 0 0 0-.097-.097L10 4" />
                <path d="m9 10-1.65-1.65a2 2 0 0 0-2.83 0l-1.68 1.68a2 2 0 0 0 0 2.83l6.59 6.59a2 2 0 0 0 2.83 0l1.24-1.24" />
              </svg>
            </div>
            <div>
              <h4>SPONSORSHIPS</h4>
              <p>From local companies &amp; startups</p>
            </div>
          </Reveal>

          <Reveal className="funding-item" delay={0.3}>
            <div className="feature__icon feature__icon--green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <circle cx="12" cy="12" r="2" />
                <path d="M6 12h.01M18 12h.01" />
              </svg>
            </div>
            <div>
              <h4>REGISTRATION FEES</h4>
              <p>₹100 - ₹300 per participant</p>
            </div>
          </Reveal>

          <Reveal className="funding-item" delay={0.4}>
            <div className="feature__icon feature__icon--magenta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <div>
              <h4>COLLABORATIONS</h4>
              <p>Partnership with tech platforms</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
