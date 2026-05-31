import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand-col">
            <div className="footer__brand">
              <span className="footer__brand-icon"></span>
              <div>
                <div className="footer__brand-main">BRAHMAIAH ACHARI</div>
                <div className="footer__brand-sub">WOOD WORKS</div>
              </div>
            </div>
            <p className="footer__tagline">
              Handcrafted furniture and woodwork for homes, temples, and businesses across
              Tirupati and Andhra Pradesh. Quality you can feel, beauty you can see.
            </p>
            <div className="footer__social">
              <a href="https://wa.me/916305416407" className="footer__social-btn" title="WhatsApp">
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {['Home', 'About', 'Gallery', 'Contact'].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="footer__link">
                    <span className="footer__link-arrow">→</span> {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Our Services</h4>
            <ul className="footer__links">
              {[
                'Custom Furniture',
                'Interior Woodwork',
                'Pooja Mandap',
                'Modular Kitchens',
                'Doors & Windows',
                'Wooden Flooring',
              ].map((s) => (
                <li key={s}>
                  <span className="footer__service">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact Us</h4>
            <div className="footer__contact-items">
              <div className="footer__contact-item">
                <span>📌</span>
                <address className="footer__address">
                  7-41, Janardhan Colony<br />
                  Near Sai Sree High School<br />
                  Vidya Nagar Colony, Tirupati Rural<br />
                  Tirupati, Andhra Pradesh – 517502
                </address>
              </div>
              <div className="footer__contact-item">
                <span>📞</span>
                <a href="tel:+916305416407" className="footer__contact-link">+91 6305416407</a>
              </div>
              <div className="footer__contact-item">
                <span>⏱️</span>
                <span className="footer__hours">Mon – Sat: 9:00 AM – 7:00 PM</span>
              </div>
              <div className="footer__contact-item">
                <span>🌏</span>
                <a
                  href="https://maps.app.goo.gl/c3u2j3EtMuMDThPm7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__contact-link"
                >
                  Get Directions ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <p>© {year} Brahmaiah Achari Wood Works. All rights reserved.</p>
          <p className="footer__bottom-tagline">Crafted with ❤️ in Tirupati, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
