import React from 'react';
import { touristSpots } from '../data/touristSpots';

function Statistics() {
  const getMaxVisitors = (stats) => {
    return Math.max(...stats.map(s => s.visitors));
  };

  const formatNumber = (num) => {
    return num.toLocaleString();
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Visitor Statistics</h1>
      <p className="page-subtitle">Annual visitor trends for world's top tourist destinations</p>

      <div className="stats-container">
        {touristSpots.map(spot => {
          const maxVisitors = getMaxVisitors(spot.visitStats);
          
          return (
            <div key={spot.id} className="stat-card">
              <h3>{spot.name}</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>📍 {spot.location}</p>
              
              <table className="stat-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Visitors</th>
                    <th>Visual Representation</th>
                  </tr>
                </thead>
                <tbody>
                  {spot.visitStats.map(stat => (
                    <tr key={stat.year}>
                      <td><strong>{stat.year}</strong></td>
                      <td>{formatNumber(stat.visitors)}</td>
                      <td>
                        <div className="stat-bar">
                          <div 
                            className="stat-bar-fill" 
                            style={{ width: `${(stat.visitors / maxVisitors) * 100}%` }}
                          >
                            {((stat.visitors / maxVisitors) * 100).toFixed(0)}%
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0f9ff', borderRadius: '5px', border: '2px solid #0891b2' }}>
                <p style={{ color: '#0891b2', fontWeight: 'bold' }}>
                  Peak Year: {spot.visitStats.reduce((max, stat) => 
                    stat.visitors > max.visitors ? stat : max
                  ).year} with {formatNumber(maxVisitors)} visitors
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Statistics;
