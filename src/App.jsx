import Starfield from './components/Starfield.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Overview from './components/Overview.jsx';
import Schedule from './components/Schedule.jsx';
import Outcomes from './components/Outcomes.jsx';
import Funding from './components/Funding.jsx';
import Risk from './components/Risk.jsx';
import Team from './components/Team.jsx';
import Approval from './components/Approval.jsx';
import Conclusion from './components/Conclusion.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Starfield />
      <CursorGlow />
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Overview />
      <Schedule />
      <Outcomes />
      <Team />
      <Funding />
      <Risk />

      <Approval />
      <Conclusion />

      <Footer />
    </>
  );
}
