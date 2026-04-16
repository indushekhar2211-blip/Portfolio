// src/components/Hero/HeroSection.jsx
import { motion } from 'framer-motion';
import './Hero.css';

function HeroSection() {
  const marqueeText = 'Textile Design  ✦  Surface Print  ✦  Weave  ✦  Embellishment  ✦  NIFT  ✦ ';

  return (
    <section className="hero">

      {/* Big background name -purely decorative */}
      <span className="hero__bg-text" aria-hidden="true">Priyanshi</span>

      <div className="hero__content">

        {/* Eyebrow label */}
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Textile Design Student -NIFT · BD/23/5102
        </motion.p>

        {/* Main heading -split into lines for stagger */}
        <div className="hero__heading">
          {['Crafting', 'Stories in', 'Thread & Ink'].map((line, i) => (
            <motion.h1
              key={line}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {line}
            </motion.h1>
          ))}
        </div>

        {/* CTA buttons */}
        <motion.div
          className="hero__cta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1 }}
        >
          <a href="#portfolio" className="btn btn--primary">View Work</a>
          <a href="#contact"   className="btn btn--ghost">Get in Touch</a>
        </motion.div>

      </div>

      {/* Scroll hint */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </motion.div>

      {/* Marquee ticker */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-inner">
          <span>{marqueeText}{marqueeText}</span>
        </div>
      </div>

    </section>
  );
}

export default HeroSection;