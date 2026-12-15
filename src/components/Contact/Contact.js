import React, { useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import { useReveal } from '../../hooks/usePortfolioHooks';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../icons/Icons';
import './Contact.css';

// Public by design: Web3Forms keys only deliver to the owner's inbox.
const WEB3FORMS_KEY = '818923fe-2152-44bf-8485-26e9fe3d87f5';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: 'Software Engineering Opportunity',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please specify a topic or subject.';
  }

  if (trimmedMessage.length < 15) {
    errors.message = 'Please share a bit more detail (at least 15 characters).';
  }

  return errors;
}

export default function Contact() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [sentName, setSentName] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendErrorHref, setSendErrorHref] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors(nextErrors);
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const mailSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    );

    setSending(true);
    setSendErrorHref(null);
    let sent = false;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...payload,
          access_key: WEB3FORMS_KEY,
          subject: `[Portfolio] ${payload.subject}`,
          from_name: payload.name,
        }),
      });
      sent = (await res.json()).success === true;
    } catch {
      sent = false;
    }
    setSending(false);

    if (!sent) {
      // Keep what they typed; offer their email app as a fallback.
      setSendErrorHref(`mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`);
      return;
    }

    window.dataLayer?.push({ event: 'generate_lead', inquiry_type: payload.subject });
    setSentName(payload.name);
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info-col">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Have an Interesting Project or Opportunity in Mind?</h2>
            <p className="section-subtitle">
              Whether you are hiring for full-stack software engineering roles, seeking Laravel &amp;
              Vue.js expertise, or looking to discuss impactful digital systems, I would be glad to
              connect.
            </p>

            <div className="contact-channels">
              <div className="surface-card channel-card">
                <div className="channel-left">
                  <span className="channel-icon">
                    <MailIcon size={18} />
                  </span>
                  <div>
                    <span className="channel-label">Direct Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="channel-value">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                className="surface-card surface-card--interactive channel-card channel-link"
              >
                <div className="channel-left">
                  <span className="channel-icon">
                    <PhoneIcon size={18} />
                  </span>
                  <div>
                    <span className="channel-label">Phone</span>
                    <span className="channel-value">{PROFILE.phone}</span>
                  </div>
                </div>
                <ArrowUpRightIcon size={16} />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card surface-card--interactive channel-card channel-link"
              >
                <div className="channel-left">
                  <span className="channel-icon">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <span className="channel-label">LinkedIn</span>
                    <span className="channel-value">Connect on LinkedIn</span>
                  </div>
                </div>
                <ArrowUpRightIcon size={16} />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card surface-card--interactive channel-card channel-link"
              >
                <div className="channel-left">
                  <span className="channel-icon">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">github.com/{PROFILE.githubUsername}</span>
                  </div>
                </div>
                <ArrowUpRightIcon size={16} />
              </a>

              <div className="contact-location">
                <MapPinIcon size={15} />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="surface-card contact-form-card">
            {sentName ? (
              <div className="form-success-state" role="status">
                <div className="success-badge">
                  <CheckIcon size={20} />
                </div>
                <h3>Message Sent</h3>
                <p>
                  Thank you, <strong>{sentName}</strong>. Your message has reached my inbox and I
                  will get back to you soon.
                </p>

                <div className="success-actions">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setSentName(null)}
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-header">
                  <h3>Send a Message</h3>
                  <p>Goes straight to my inbox.</p>
                </div>

                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Inquiry Type</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  >
                    <option value="Software Engineering Opportunity">
                      Software Engineering Opportunity
                    </option>
                    <option value="Laravel & Vue.js Consultation">
                      Laravel &amp; Vue.js Consultation
                    </option>
                    <option value="Full-Stack Project Collaboration">
                      Full-Stack Project Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                  {errors.subject && (
                    <span id="contact-subject-error" className="field-error" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <div className="label-row">
                    <label htmlFor="contact-message">Message</label>
                    <span className="char-count">{values.message.trim().length} / 15+ chars</span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share details about your role, project scope, or timeline..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    required
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {sendErrorHref && (
                  <p className="field-error" role="alert">
                    Message could not be sent right now.{' '}
                    <a href={sendErrorHref}>Send it from your email app instead</a>.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn--primary form-submit-btn"
                  disabled={sending}
                  aria-busy={sending}
                >
                  <span>{sending ? 'Sending…' : 'Send Message'}</span>
                  <ArrowRightIcon size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
