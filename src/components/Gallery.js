import React, { useState } from 'react';
import './Gallery.css';

const categories = ['All', 'Furniture', 'Interiors', 'Doors & Windows', 'Pooja Units'];

const images = [
  {
    url: 'https://images.unsplash.com/photo-1647180036068-eefe182fadb7?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Living Room Sofa Set',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1631048499455-4f9e26f23b9f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Bedroom Interior Design',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1718894071402-fb944e2a1849?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Wooden Bedroom Set',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1722605090433-41d1183a792d?q=80&w=1030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Modular Kitchen Cabinets',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1560184897-0e5d96d86acd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Classic Dining Table',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1706734463726-0ed0e7de3e4e?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Wooden Wardrobe',
    category: 'Furniture',
  },
  {
    url: 'https://images.unsplash.com/photo-1772797583328-f83bc3f94f80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fHJvb20lMjB3b29kZW4lMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D',
    title: 'Living Room Interior',
    category: 'Interiors',
  },
  {
    url: 'https://images.unsplash.com/photo-1748721639142-187c4ad3f8fd?q=80&w=926&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Pooja Mandap Unit',
    category: 'Pooja Units',
  },
  {
    url: 'https://images.unsplash.com/photo-1644761749118-1cefa9f78860?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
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
