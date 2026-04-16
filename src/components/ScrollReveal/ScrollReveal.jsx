// src/components/ScrollReveal/ScrollReveal.jsx
import { useEffect, useRef } from 'react';

/**
 * Wraps any children and adds a fade-up reveal animation
 * when the element enters the viewport.
 *
 * Props:
 *   delay     -0 | 1 | 2 | 3   (maps to .reveal-delay-N class)
 *   className -extra classes for the wrapper div
 *   as        -HTML tag to render (default: 'div')
 *   threshold -how much of element must be visible before triggering (0–1)
 */
function ScrollReveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
  threshold = 0.15,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          // Once revealed, stop watching -saves performance
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${delayClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default ScrollReveal;