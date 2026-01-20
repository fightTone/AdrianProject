import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>Discover the World's Most Amazing Destinations</h1>
        <p>Explore iconic landmarks, rich history, and breathtaking beauty</p>
        <Link to="/spots" className="cta-button">
          Start Exploring
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🗺️</div>
          <h3>Tourist Spots</h3>
          <p>Browse through the world's most visited and iconic tourist destinations with stunning photos.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📜</div>
          <h3>Rich History</h3>
          <p>Learn about the fascinating history and cultural significance of each landmark.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Visit Statistics</h3>
          <p>Explore visitor trends and statistics to plan your perfect trip.</p>
        </div>
      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center' }}>
        <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>Why Travel?</h2>
        <p style={{ fontSize: '1.1rem', color: '#555', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          Travel opens your mind to new cultures, experiences, and perspectives. 
          Each destination tells a unique story through its architecture, people, and traditions. 
          Whether you're standing before ancient wonders or modern marvels, every journey 
          enriches your understanding of our diverse and beautiful world.
        </p>
      </div>
    </div>
  );
}

export default Home;
