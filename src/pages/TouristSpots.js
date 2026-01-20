import React from 'react';
import { touristSpots } from '../data/touristSpots';

function TouristSpots() {
  return (
    <div className="page-container">
      <h1 className="page-title">World's Most Iconic Tourist Spots</h1>
      <p className="page-subtitle">Explore breathtaking destinations from around the globe</p>

      <div className="spots-grid">
        {touristSpots.map(spot => (
          <div key={spot.id} className="spot-card">
            <img 
              src={spot.image} 
              alt={spot.name} 
              className="spot-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x600?text=' + encodeURIComponent(spot.name);
              }}
            />
            <div className="spot-content">
              <h3>{spot.name}</h3>
              <p className="spot-location">
                📍 {spot.location}
              </p>
              <p className="spot-description">{spot.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TouristSpots;
