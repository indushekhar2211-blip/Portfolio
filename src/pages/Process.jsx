// src/pages/Process.jsx
import ScrollReveal from '../components/ScrollReveal/ScrollReveal';
import './Process.css';

const STEPS = [
  {
    num: '01',
    title: 'Research & Inspiration',
    body: 'Mood boarding, trend analysis, and deep research into the theme -whether it\'s the Vedas, botanical nostalgia, or the freshness of spring fruit.',
  },
  {
    num: '02',
    title: 'Hand-drawn Ideation',
    body: 'Every motif begins with pencil and paper. The hand-drawn stage is where raw ideas take shape without digital interference.',
  },
  {
    num: '03',
    title: 'Digital Development',
    body: 'Motifs are digitised in Adobe Illustrator -cleaned, refined, coloured, and built into repeats, coordinates, borders, and jaals.',
  },
  {
    num: '04',
    title: 'Technical Execution',
    body: 'For weave projects: loom setup, drafting, denting, and sampling. For surface work: print separations and colourway variations.',
  },
  {
    num: '05',
    title: 'Application & Styling',
    body: 'Final designs applied to end products -garments, home textiles, accessories -to demonstrate real-world design intent.',
  },
];

function Process() {
  return (
    <section className="process" id="process">
      <div className="process__header">
        <ScrollReveal>
          <p className="section-eyebrow">How I work</p>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <h2 className="section-heading">
            Design<br /><em>Process</em>
          </h2>
        </ScrollReveal>
      </div>

      <div className="process__steps">
        {STEPS.map((step, i) => (
          <ScrollReveal key={step.num} delay={Math.min(i % 4, 3)}>
            <div className="process__step">
              <span className="process__step-num">{step.num}</span>
              <div className="process__step-body">
                <h3 className="process__step-title">{step.title}</h3>
                <p className="process__step-text">{step.body}</p>
              </div>
              <div className="process__step-line" aria-hidden="true" />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Process;