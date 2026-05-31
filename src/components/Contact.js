import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Here you can integrate EmailJS, Formspree, or any backend
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      <div className="contact__inner">
        {/* Header */}
        <div className="contact__header">
          <p className="contact__label">Get In Touch</p>
          <h2 className="contact__title">Let's Build Something<br /><em>Beautiful Together</em></h2>
        </div>

        <div className="contact__body">
          {/* Info */}
          <div className="contact__info">
            <div className="contact__info-block">
              <span className="contact__info-icon">📌</span>
              <div>
                <h4>Visit Our Workshop</h4>
                <p>7-41, Janardhan Colony</p>
                <p>Near Sai Sree High School</p>
                <p>Vidya Nagar Colony, Tirupati Rural</p>
                <p>Tirupati, Andhra Pradesh – 517502</p>
              </div>
            </div>

            <div className="contact__info-block">
              <span className="contact__info-icon">📞</span>
              <div>
                <h4>Call Us</h4>
                <a href="tel:+916305416407" className="contact__info-link">+91 6305416407</a>
                <p className="contact__info-note">Mon – Sat, 9 AM – 7 PM</p>
              </div>
            </div>

            <div className="contact__info-block">
              <span className="contact__info-icon">🌏</span>
              <div>
                <h4>Find Us</h4>
                <a
                  href="https://maps.app.goo.gl/c3u2j3EtMuMDThPm7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__info-link"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="contact__map">
              <iframe
                title="Store Location"
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=brahmaiah%20achari%20wood%20works&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '3px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <form className="contact__form" onSubmit={submit}>
            <h3 className="contact__form-title">Send Us a Message</h3>

            <div className="contact__field">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handle}
                placeholder="e.g. Kishore Kayam"
                required
              />
            </div>

            <div className="contact__row">
              <div className="contact__field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handle}
                  placeholder="+91 XXXXX XXXXX"
                  required
                />
              </div>
              <div className="contact__field">
                <label>Email (optional)</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handle}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="contact__field">
              <label>Your Requirement</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handle}
                rows={5}
                placeholder="Describe your project — furniture type, room dimensions, wood preference, budget..."
                required
              />
            </div>

            <button type="submit" className={`contact__submit ${sent ? 'sent' : ''}`}>
              {sent ? '✓ Message Sent!' : 'Send Enquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
