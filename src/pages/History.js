import React from 'react';
import { touristSpots } from '../data/touristSpots';

function History() {
  return (
    <div className="page-container">
      <h1 className="page-title">Historical Background</h1>
      <p className="page-subtitle">Discover the rich history behind each iconic landmark</p>

      <div className="history-container">
        {touristSpots.map(spot => (
          <div key={spot.id} className="history-item">
            <div>
              <img 
                src={spot.image} 
                alt={spot.name} 
                className="history-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(spot.name);
                }}
              />
            </div>
            <div className="history-content">
              <h3>{spot.name}</h3>
              <p className="history-year">
                📅 Established: {spot.yearEstablished > 0 ? spot.yearEstablished + ' AD' : Math.abs(spot.yearEstablished) + ' BC'}
              </p>
              <p className="history-text">{spot.history}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
