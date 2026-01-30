import { useRef, useState } from 'react';
import { SectionShell } from '../components/SectionShell';
import { personalInfo } from '../data/resumeData';
import emailjs from '@emailjs/browser';

export function Contact() {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});


  function validate() {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required.';
    if (!formData.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) errs.email = 'Invalid email.';
    if (!formData.message.trim()) errs.message = 'Message is required.';
    return errs;
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  }

  // EmailJS config (replace with your own EmailJS service/template/user IDs)
  const EMAILJS_SERVICE_ID = 'service_dh56e3i';
  const EMAILJS_TEMPLATE_ID = 'template_u8l5etr';
  const EMAILJS_USER_ID = 'U8Y5xkbt_zswpO3sh';

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSending(true);
    setResult(null);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_USER_ID
      );
      setResult({ success: true, message: 'Message sent successfully!' });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setResult({ success: false, message: 'Failed to send. Please try again.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Contact"
      description="Reach out for full-stack development opportunities, internships, or project collaborations."
    >
      <div className="contact-grid">
        <div className="contact-text">
          <p>
            I am actively looking for full-stack and web development roles
            where I can contribute using React.js, Node.js, Express.js, and
            MongoDB while continuing to grow my skills.
          </p>
          <p>
            I am comfortable working with REST APIs, authentication,
            database design, and frontend-backend integration, and I am eager
            to contribute to production-grade projects.
          </p>
        </div>

        <div>
          <div className="contact-card" style={{ marginBottom: 24 }}>
            <ul className="contact-field-list">
              <li className="contact-field-row">
                <span className="contact-field-label">Email:</span>
                <a href="mailto:rutikghose@gmail.com" className="contact-field-link">rutikghose@gmail.com</a>
              </li>
              <li className="contact-field-row">
                <span className="contact-field-label">Phone:</span>
                <span className="contact-field-link">9960824259</span>
              </li>
              <li className="contact-field-row">
                <span className="contact-field-label">LinkedIn:</span>
                <a href="https://www.linkedin.com/in/rutikghose/" target="_blank" rel="noopener noreferrer" className="contact-field-link">linkedin.com/in/rutikghose</a>
              </li>
              <li className="contact-field-row">
                <span className="contact-field-label">GitHub:</span>
                <a href="https://github.com/rutikghose" target="_blank" rel="noopener noreferrer" className="contact-field-link">github.com/rutikghose</a>
              </li>
            </ul>
          </div>
          <div className="contact-card">
            <form ref={form} onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                  disabled={sending}
                  autoComplete="name"
                  required
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                  disabled={sending}
                  autoComplete="email"
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                  disabled={sending}
                  required
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>
              <button
                type="submit"
                className="button-primary fade-in animate-on-scroll"
                style={{ animationDelay: '0.1s', minWidth: 120 }}
                disabled={sending}
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {result && (
                <div className={`form-result ${result.success ? 'success' : 'error'}`}>{result.message}</div>
              )}
            </form>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

