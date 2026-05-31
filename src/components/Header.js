import React, { useState, useEffect } from 'react';
import './Header.css';

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Header({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        {/* Logo / Store Name */}
        <a href="#home" className="header__brand">
          <span className="header__brand-icon"></span>
          <div className="header__brand-text">
            <span className="header__brand-main">BRAHMAIAH ACHARI</span>
            <span className="header__brand-sub">WOOD WORKS</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="header__nav">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`header__nav-link ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="header__cta">Get a Quote</a>
        </nav>

        {/* Hamburger */}
        <button
          className={`header__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`header__mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className={`header__mobile-link ${activeSection === link.id ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="header__mobile-cta" onClick={() => setMenuOpen(false)}>
          Get a Quote
        </a>
      </div>
    </header>
  );
}
