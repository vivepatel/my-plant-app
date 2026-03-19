import React, { useState } from 'react';
import './App.css';

const plants = [
  {
    name: "Rose",
    emoji: "🌹",
    category: "Flowering",
    description: "Roses are classic flowering plants known for their beauty and fragrance. They come in hundreds of varieties and colors.",
    care: "Full sun, regular watering, well-drained soil",
    origin: "Asia",
    lifespan: "Perennial",
  },
  {
    name: "Aloe Vera",
    emoji: "🌵",
    category: "Succulent",
    description: "Aloe Vera is a succulent plant known for its thick, fleshy leaves filled with a gel used in skincare and medicine.",
    care: "Indirect sunlight, minimal watering, sandy soil",
    origin: "Arabian Peninsula",
    lifespan: "Perennial",
  },
  {
    name: "Sunflower",
    emoji: "🌻",
    category: "Flowering",
    description: "Sunflowers are tall, bright yellow flowers that always face the sun. They are also grown for their edible seeds.",
    care: "Full sun, moderate watering, fertile soil",
    origin: "North America",
    lifespan: "Annual",
  },
  {
    name: "Bamboo",
    emoji: "🎋",
    category: "Grass",
    description: "Bamboo is one of the fastest-growing plants on Earth. It is used in construction, food, and as an ornamental plant.",
    care: "Partial shade, frequent watering, moist soil",
    origin: "Asia",
    lifespan: "Perennial",
  },
  {
    name: "Tulip",
    emoji: "🌷",
    category: "Flowering",
    description: "Tulips are elegant spring flowers that come in almost every color. They are one of the most popular flowers worldwide.",
    care: "Full sun, moderate watering, well-drained soil",
    origin: "Central Asia",
    lifespan: "Perennial",
  },
  {
    name: "Cactus",
    emoji: "🌵",
    category: "Succulent",
    description: "Cacti are drought-resistant plants adapted to dry environments. They store water in their thick stems and have spines instead of leaves.",
    care: "Full sun, very little watering, sandy soil",
    origin: "Americas",
    lifespan: "Perennial",
  },
];

const categories = ["All", ...new Set(plants.map((p) => p.category))];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? plants : plants.filter((p) => p.category === filter);

  return (
    <div className="app">
      <header className="header">
        <h1>🌿 Plant Encyclopedia</h1>
        <p>Discover and learn about amazing plants from around the world</p>
      </header>

      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((plant) => (
          <div className="card" key={plant.name} onClick={() => setSelected(plant)}>
            <div className="card-emoji">{plant.emoji}</div>
            <h2>{plant.name}</h2>
            <span className="badge">{plant.category}</span>
            <p>{plant.description.slice(0, 80)}...</p>
            <button className="learn-btn">Learn More</button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-emoji">{selected.emoji}</div>
            <h2>{selected.name}</h2>
            <span className="badge">{selected.category}</span>
            <p className="modal-desc">{selected.description}</p>
            <div className="modal-details">
              <div><strong>🌍 Origin:</strong> {selected.origin}</div>
              <div><strong>🌱 Care:</strong> {selected.care}</div>
              <div><strong>⏳ Lifespan:</strong> {selected.lifespan}</div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>🌱 Built with React · Hosted on GitHub Pages</p>
      </footer>
    </div>
  );
}
