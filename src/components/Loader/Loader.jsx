import { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

function Loader({ onComplete }) {
  useEffect(() => {
    // Complete loader after 3.8 seconds (2.2s thread draw + 0.6s image reveal + 1s display)
    const timer = setTimeout(onComplete, 3800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // SVG thread paths that form a circular embroidery hoop
  const threadPaths = [
    // Outer circle segments
    'M 150 50 Q 200 40 250 50 Q 280 60 290 90',
    'M 290 90 Q 300 130 290 170 Q 280 200 250 210',
    'M 250 210 Q 200 220 150 210 Q 120 200 110 170',
    'M 110 170 Q 100 130 110 90 Q 120 60 150 50',
    // Inner decorative curves
    'M 140 100 Q 150 95 160 100',
    'M 240 100 Q 250 95 260 100',
    'M 160 190 Q 150 195 140 190',
    'M 260 190 Q 250 195 240 190',
  ];

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 2.4 }}
    >
      {/* Background */}
      <div className="loader__background" />

      {/* SVG Container for threads */}
      <svg
        className="loader__svg"
        viewBox="0 0 300 300"
        width="420"
        height="420"
      >
        <defs>
          <filter id="threadGlow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="threadGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </radialGradient>
        </defs>

        {/* Thread paths - forming embroidery hoop */}
        {threadPaths.map((path, i) => (
          <motion.path
            key={i}
            d={path}
            stroke="url(#threadGradient)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            filter="url(#threadGlow)"
            initial={{ strokeDasharray: 100, strokeDashoffset: 100, opacity: 0 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            transition={{
              duration: 2.2,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Center circle outline */}
        <motion.circle
          cx="150"
          cy="150"
          r="85"
          stroke="#D4AF37"
          strokeWidth="1.5"
          fill="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 0.6, delay: 1 }}
        />
      </svg>

      {/* Profile Image - revealed after threads */}
      <motion.div
        className="loader__image-wrapper"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 2.2, ease: 'easeOut' }}
      >
        <div className="loader__image-circle">
          <img
            src="/images/priyanshi.png"
            alt="Priyanshi"
            className="loader__image"
          />
        </div>
      </motion.div>

      {/* Grain texture overlay */}
      <div className="loader__grain" />
    </motion.div>
  );
}

export default Loader;
