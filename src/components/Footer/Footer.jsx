// src/components/Footer/Footer.jsx
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">

      {/* Big CTA heading */}
      <div className="footer__top">
        <p className="footer__eyebrow">Let's work together</p>
        <h2 className="footer__heading">
          Have a project<br />
          <em>in mind?</em>
        </h2>
        <a
          href="mailto:Priyanshi.kumari@nift.ac.in"
          className="footer__email-link"
        >
          Priyanshi.kumari@nift.ac.in
        </a>
      </div>

      {/* Divider */}
      <div className="footer__divider" />

      {/* Bottom row */}
      <div className="footer__bottom">
        <p className="footer__copy">
          © {year} Priyanshi Kumari · NIFT · TD-06
        </p>

        <nav className="footer__social" aria-label="Social links">
          <a
            href="https://www.behance.net/b9f1f234"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
          >
            Behance ↗
          </a>
         
        </nav>
      </div>

      {/* Large watermark */}
      <span className="footer__watermark" aria-hidden="true">PK</span>
    </footer>
  );
}

export default Footer;