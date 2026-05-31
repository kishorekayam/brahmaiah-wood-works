import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <div className="hero">
      {/* Wood grain texture overlay */}
      <div className="hero__grain" />

      {/* Background image using Unsplash wood workshop */}
      <div className="hero__bg" />

      <div className="hero__overlay" />

      <div className="hero__content">
        {/* Top label */}
        <p className="hero__eyebrow">Est. in Tirupati, Andhra Pradesh</p>

        {/* Store Name in Block Letters */}
        <h1 className="hero__title">
          <span className="hero__title-line1">BRAHMAIAH ACHARI</span>
          <span className="hero__title-divider">
            <span className="hero__title-line" />
            <span className="hero__title-icon"></span>
            <span className="hero__title-line" />
          </span>
          <span className="hero__title-line2">WOOD WORKS</span>
        </h1>

        <p className="hero__tagline">
          Crafting Legacy Through Wood — Furniture, Interiors &amp; Custom Joinery
        </p>

        <div className="hero__actions">
          <a href="#gallery" className="hero__btn hero__btn--primary">View Our Work</a>
          <a href="#contact" className="hero__btn hero__btn--secondary">Contact Us</a>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          {[
            { value: '25+', label: 'Years Experience' },
            { value: '500+', label: 'Projects Done' },
            { value: '100%', label: 'Handcrafted' },
          ].map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </div>
  );
}
