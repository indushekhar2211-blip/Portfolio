// src/pages/Portfolio.jsx
import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import ScrollReveal from '../components/ScrollReveal/ScrollReveal';
import { projects } from '../data/projects';
import './Portfolio.css';

// Derive unique categories from data
const ALL = 'All';
const categories = [ALL, ...new Set(projects.map((p) => p.category))];

function Portfolio() {
  const [active, setActive] = useState(ALL);
  const [selected, setSelected] = useState(null); // for modal/detail view
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setSlide(0);
  }, [selected]);

  const filtered = active === ALL
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <section className="portfolio" id="portfolio">

      {/* Section header */}
      <div className="portfolio__header">
        <ScrollReveal>
          <p className="section-eyebrow">Selected Work</p>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <h2 className="section-heading">
            Projects &<br /><em>Case Studies</em>
          </h2>
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal delay={2}>
          <div className="portfolio__filters" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                className={`portfolio__filter-btn ${active === cat ? 'portfolio__filter-btn--active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Project grid */}
      <div className="portfolio__grid">
        {filtered.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={setSelected}
          />
        ))}
      </div>

      {/* Count */}
      <ScrollReveal>
        <p className="portfolio__count">
          Showing {filtered.length} of {projects.length} projects
        </p>
      </ScrollReveal>

      {/* ── Project Detail Modal ── */}
      {selected && (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={(e) => e.target === e.currentTarget && setSelected(null)}
        >
          <div className="project-modal__panel">
            <button
              className="project-modal__close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ✕
            </button>

            {/* Image */}
            <div
              className="project-modal__image"
              style={{ background: selected.color }}
            >
              {selected.images?.length > 0 ? (
                <>
                  <img
                    src={selected.images[slide]}
                    alt={`${selected.title} - Slide ${slide + 1}`}
                  />
                  <button
                    type="button"
                    className="project-modal__nav project-modal__nav--prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlide((prev) => (prev - 1 + selected.images.length) % selected.images.length);
                    }}
                    aria-label="Previous image"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="project-modal__nav project-modal__nav--next"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlide((prev) => (prev + 1) % selected.images.length);
                    }}
                    aria-label="Next image"
                  >
                    ›
                  </button>
                  <div className="project-modal__slider-counter">
                    {slide + 1}/{selected.images.length}
                  </div>
                </>
              ) : selected.thumbnail ? (
                <img src={selected.thumbnail} alt={selected.title} />
              ) : (
                <span className="project-modal__placeholder">{selected.title.charAt(0)}</span>
              )}
            </div>

            {/* Content */}
            <div className="project-modal__content">
              <span className="project-modal__cat">{selected.category}</span>
              <h2 className="project-modal__title">{selected.title}</h2>
              <p className="project-modal__subtitle">{selected.subtitle}</p>
              <p className="project-modal__desc">{selected.description}</p>

              {/* Specs (if weave project) */}
              {selected.specs && (
                <div className="project-modal__specs">
                  <p className="project-modal__specs-heading">Specifications</p>
                  <div className="project-modal__specs-grid">
                    {Object.entries(selected.specs).map(([k, v]) => (
                      <div key={k} className="project-modal__spec-row">
                        <span className="project-modal__spec-key">{k}</span>
                        <span className="project-modal__spec-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              <div className="project-modal__tags">
                {selected.tags.map((tag) => (
                  <span key={tag} className="project-card__tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;