import Reveal from './Reveal.jsx';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__grid">
        {/* Brand column */}
        <Reveal className="footer__col footer__col--brand">
          <div className="footer__brand">
            <svg viewBox="0 0 150 100" fill="currentColor" aria-hidden="true" style={{ width: '40px', height: 'auto', color: '#fff' }}>
              <path d="M0,40 L40,0 H100 V45 H65 V100 H35 V42 H0 Z" />
              <path d="M52,40 L92,0 H152 V45 H117 V100 H87 V42 H52 Z" />
            </svg>
            <div className="footer__brand-text">
              <span>TECH <strong>TITANS</strong></span>
              <small>TECH CLUB</small>
            </div>
          </div>
          <p className="footer__blurb">
            Building a strong technical culture through innovation, competition, and collaboration.
          </p>
        </Reveal>

        {/* Navigation column */}
        <Reveal className="footer__col" delay={0.1}>
          <h4 className="footer__heading">Navigation</h4>
          <ul className="footer__links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#team">Team</a></li>
          </ul>
        </Reveal>

        {/* Event details column */}
        <Reveal className="footer__col" delay={0.2}>
          <h4 className="footer__heading">Event Details</h4>
          <ul className="footer__details">
            <li><span>Event:</span> <strong>TECH FAIR 2.0</strong></li>
            <li><span>Theme:</span> <strong>FutureTech / AI &amp; Innovation</strong></li>
            <li><span>Mode:</span> <strong>Offline</strong></li>
            <li><span>Year:</span> <strong className="footer__year">2026</strong></li>
          </ul>
        </Reveal>
      </div>

      <div className="footer__bar">
        <div className="footer__copyright">© 2026 TECH TITANS. ALL RIGHTS RESERVED.</div>
        <div className="footer__edition">MEGA TECH FEST — FUTURETECH EDITION</div>
      </div>
    </footer>
  );
}
