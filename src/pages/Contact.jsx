// src/pages/Contact.jsx
import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal/ScrollReveal';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Opens native mail client with pre-filled details
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Priyanshi,\n\n${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:Priyanshi.kumari@nift.ac.in?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">

      <div className="contact__grid">

        {/* Left -info */}
        <div className="contact__info">
          <ScrollReveal>
            <p className="section-eyebrow">Contact</p>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <h2 className="section-heading contact__heading">
              Let's create<br /><em>something</em><br />beautiful
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={2}>
            <div className="contact__details">
              <a href="mailto:Priyanshi.kumari@nift.ac.in" className="contact__detail-link">
                <span className="contact__detail-label">Email</span>
                <span className="contact__detail-value">Priyanshi.kumari@nift.ac.in</span>
              </a>
              
              <a
                href="https://www.behance.net/b9f1f234"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__detail-link"
              >
                <span className="contact__detail-label">Portfolio</span>
                <span className="contact__detail-value">Behance ↗</span>
              </a>
              <div className="contact__detail-link">
                <span className="contact__detail-label">Based in</span>
                <span className="contact__detail-value">India</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right -form */}
        <ScrollReveal className="contact__form-col" delay={2}>
          {submitted ? (
            <div className="contact__success">
              <span className="contact__success-icon">✦</span>
              <p>Your mail client should have opened.<br />Looking forward to connecting!</p>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field">
                <label className="contact__label" htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="contact__input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="contact__input"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label className="contact__label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="contact__textarea"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact__submit">
                Send Message →
              </button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Contact;