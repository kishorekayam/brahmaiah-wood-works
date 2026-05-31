import React from 'react';
import './About.css';

const values = [
  {
    icon: '🔨',
    title: 'Master Craftsmanship',
    desc: 'Each piece is handcrafted with decades of passed-down skill and an eye for perfection.',
  },
  {
    icon: '🌳',
    title: 'Premium Wood Selection',
    desc: 'We source only the finest teak, rosewood, and seasoned hardwoods for lasting durability.',
  },
  {
    icon: '📐',
    title: 'Custom Designs',
    desc: 'Every project is tailored to your space and vision — no two pieces are alike.',
  },
  {
    icon: '🤝',
    title: 'Trusted for Generations',
    desc: 'Families across Tirupati have trusted us for their homes, temples, and commercial spaces.',
  },
];

export default function About() {
  return (
    <div className="about">
      <div className="about__inner">
        {/* Left: Image */}
        <div className="about__visual">
          <div className="about__img-frame">
            <img
              src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"
              alt="Wood crafting workshop"
              className="about__img"
            />
            <div className="about__img-badge">
              <span className="about__badge-num">25+</span>
              <span className="about__badge-text">Years of<br />Craft</span>
            </div>
          </div>

          {/* Second small image */}
          <div className="about__img-secondary-frame">
            <img
              src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80"
              alt="Handcrafted furniture detail"
              className="about__img-secondary"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="about__content">
          <p className="about__label">Our Story</p>
          <h2 className="about__title">
            Rooted in Tradition,<br />
            <em>Built for Today</em>
          </h2>
          <div className="about__divider">
            <span />
            <span className="about__divider-dot" />
            <span />
          </div>
          <p className="about__text">
            Brahmaiah Achari Wood Works was born from a deep love for wood and the art of
            transforming it into something beautiful and functional. Located in the heart of
            Tirupati, we have been serving homes, temples, and businesses across Andhra Pradesh
            for over two and a half decades.
          </p>
          <p className="about__text">
            Our master craftsmen bring traditional joinery techniques together with modern
            precision — whether it is an ornate pooja mandap, custom bedroom furniture, modular
            kitchen frames, or commercial fit-outs. Every nail, every joint, every finish
            reflects our commitment to quality.
          </p>

          {/* Values grid */}
          <div className="about__values">
            {values.map((v) => (
              <div key={v.title} className="about__value">
                <span className="about__value-icon">{v.icon}</span>
                <div>
                  <h4 className="about__value-title">{v.title}</h4>
                  <p className="about__value-desc">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="about__cta">Work With Us</a>
        </div>
      </div>
    </div>
  );
}
