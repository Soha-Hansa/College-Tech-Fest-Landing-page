import Reveal from './Reveal.jsx';

export default function SectionHead({ num, children }) {
  return (
    <div className="section__head">
      <Reveal className="section__num">{num}</Reveal>
      <Reveal as="h2" className="section__title" delay={0.1}>
        {children}
      </Reveal>
    </div>
  );
}
