// src/components/Navbar/Navbar.jsx
import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Work',    href: '#portfolio' },
  { label: 'About',   href: '#about'     },
  { label: 'Process', href: '#process'   },
  { label: 'Contact', href: '#contact'   },
];

function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Detect scroll to swap navbar style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight active section via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo / name */}
        <button className="navbar__logo" onClick={(e) => handleLinkClick(e, '#')} aria-label="Back to top">
          <span className="navbar__logo-name">Priyanshi</span>
          <span className="navbar__logo-dot">✦</span>
        </button>

        {/* Desktop links */}
        <nav className="navbar__links" role="navigation" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={`navbar__link ${activeSection === href.slice(1) ? 'navbar__link--active' : ''}`}
              onClick={(e) => handleLinkClick(e, href)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Resume CTA */}
        <a
          href="https://www.behance.net/b9f1f234"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__cta"
        >
          Behance ↗
        </a>

        {/* Mobile dropdown */}
        <div className="navbar__dropdown-wrapper">
          <button
            className={`navbar__dropdown-trigger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span>Menu</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13 6L8 11L3 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dropdown menu */}
          <div className={`navbar__dropdown-menu ${menuOpen ? 'navbar__dropdown-menu--open' : ''}`}>
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="navbar__dropdown-link"
                onClick={(e) => handleLinkClick(e, href)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;