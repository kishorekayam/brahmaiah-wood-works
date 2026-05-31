import React, { useState } from 'react';
import './Gallery.css';

const categories = ['All', 'Furniture', 'Interiors', 'Doors & Windows', 'Pooja Units'];

const images = [
  {
    url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    title: 'Living Room Sofa Set',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    title: 'Bedroom Interior Design',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    title: 'Wooden Bedroom Set',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=800&q=80',
    title: 'Modular Kitchen Cabinets',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    title: 'Classic Dining Table',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1558997519-83ea9252eef8?w=800&q=80',
    title: 'Wooden Wardrobe',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    title: 'Living Room Interior',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800&q=80',
    title: 'Pooja Mandap Unit',
    category: 'Pooja Units',
  },
  {
    url: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&q=80',
    title: 'Carved Wooden Door',
    category: 'Doors & Windows',
  },
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === 'All' ? images : images.filter((i) => i.category === active);

  return (
    <div className="gallery">
      <div className="gallery__inner">
        {/* Section Header */}
        <div className="gallery__header">
          <p className="gallery__label">Our Portfolio</p>
          <h2 className="gallery__title">Crafted With Pride</h2>
          <p className="gallery__subtitle">
            A glimpse into the work that has adorned homes and spaces across Tirupati
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="gallery__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="gallery__grid">
          {filtered.map((img, i) => (
            <div
              key={i}
              className="gallery__item"
              onClick={() => setLightbox(img)}
            >
              <img src={img.url} alt={img.title} className="gallery__img" />
              <div className="gallery__item-overlay">
                <span className="gallery__item-category">{img.category}</span>
                <h3 className="gallery__item-title">{img.title}</h3>
                <span className="gallery__item-icon">⊕</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="gallery__lightbox" onClick={() => setLightbox(null)}>
          <button className="gallery__lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          <div className="gallery__lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.title} />
            <div className="gallery__lightbox-info">
              <span>{lightbox.category}</span>
              <h3>{lightbox.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
