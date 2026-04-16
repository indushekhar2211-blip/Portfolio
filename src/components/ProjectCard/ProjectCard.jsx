// src/components/ProjectCard/ProjectCard.jsx
import { useState, useRef } from 'react';
import ScrollReveal from '../ScrollReveal/ScrollReveal';
import './ProjectCard.css';

/**
 * ProjectCard
 * Props:
 *   project  -single object from projects.js
 *   index    -number, used for stagger delay
 *   onClick  -callback when card is clicked
 */
function ProjectCard({ project, index = 0, onClick }) {
  const [hovered, setHovered] = useState(false);
  // Track mouse position within card for parallax tilt
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width  - 0.5;   // -0.5 to 0.5
    const cy = (e.clientY - rect.top)  / rect.height - 0.5;
    setTilt({ x: cy * -8, y: cx * 8 });                        // max 8° rotation
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const sizeClasses = [
    'project-card--featured',
    'project-card--tall',
    'project-card--compact',
    'project-card--small',
    'project-card--compact',
  ];
  const sizeClass = sizeClasses[index % sizeClasses.length];

  return (
    <ScrollReveal
      as="div"
      className="project-card-reveal"
      delay={Math.min(index, 3)}
    >
      <article
        ref={cardRef}
        className={`project-card ${sizeClass}`}
        style={{
          '--card-accent': project.color,
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovered
            ? 'transform 0.1s ease'
            : 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onClick && onClick(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick && onClick(project)}
        aria-label={`View project: ${project.title}`}
      >
        {/* Image area */}
      <div className="project-card__image-wrap">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            className="project-card__image"
            loading="lazy"
          />
        ) : (
          /* Fallback placeholder using project color */
          <div
            className="project-card__placeholder"
            style={{ background: project.color }}
          >
            <span className="project-card__placeholder-text">
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className={`project-card__overlay ${hovered ? 'project-card__overlay--visible' : ''}`}>
          <span className="project-card__view-label">View Project →</span>
        </div>
      </div>

      {/* Card body */}
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category">{project.category}</span>
          <span className="project-card__year">{project.year}</span>
        </div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>

        {/* Tags */}
        <div className="project-card__tags">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="project-card__tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Accent line at bottom */}
      <div
        className={`project-card__accent-line ${hovered ? 'project-card__accent-line--active' : ''}`}
      />
      </article>
    </ScrollReveal>
  );
}

export default ProjectCard;