// src/pages/About.jsx
import ScrollReveal from '../components/ScrollReveal/ScrollReveal';
import { skills } from '../data/projects';
import './About.css';

function About() {
  return (
    <section className="about" id="about">

      {/* Two-column layout */}
      <div className="about__grid">

        {/* Left -text */}
        <div className="about__text-col">
          <ScrollReveal>
            <p className="section-eyebrow">About</p>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <h2 className="section-heading about__heading">
              Design as a<br />
              <em>living language</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <p className="about__philosophy">
              Design embodies the harmony between movement, materiality, and
              emotion -viewing textiles as living entities that flow and
              transform like elements of nature. Each surface and structure
              expresses a rhythm of balance between softness and strength.
            </p>
            <p className="about__philosophy">
              Rooted in experimentation and sustainability, the philosophy
              explores transparency, layering, and tactile depth to evoke a
              sense of quiet elegance and fluid motion within every creation.
            </p>
          </ScrollReveal>

          {/* Stats row */}
          <ScrollReveal delay={3}>
            <div className="about__stats">
              {[
                { num: '5',  label: 'Projects completed' },
                { num: '7',  label: 'Weave structures mastered' },
                { num: '4',  label: 'Design themes explored' },
              ].map(({ num, label }) => (
                <div key={label} className="about__stat">
                  <span className="about__stat-num">{num}</span>
                  <span className="about__stat-label">{label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Right -image placeholder + decorative element */}
        <ScrollReveal className="about__image-col" delay={1}>
          <div className="about__image-wrap">
            <div className="about__image-placeholder">
              <img src="/images/priyanshi.jpg" alt="Priyanshi portrait" />
            </div>
            {/* Decorative gold frame offset */}
            <div className="about__image-frame" />
          </div>
        </ScrollReveal>
      </div>

      {/* ── Skills grid ── */}
      <div className="about__skills-section">
        <ScrollReveal>
          <p className="section-eyebrow" style={{ marginBottom: '2rem' }}>
            Skills & Tools
          </p>
        </ScrollReveal>

        <div className="about__skills-grid">
          {skills.map((group, i) => (
            <ScrollReveal key={group.category} delay={Math.min(i, 3)}>
              <div className="about__skill-group">
                <h3 className="about__skill-group-title">{group.category}</h3>
                <ul className="about__skill-list">
                  {group.items.map((item) => (
                    <li key={item} className="about__skill-item">
                      <span className="about__skill-dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;