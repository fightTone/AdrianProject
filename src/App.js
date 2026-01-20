import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import TouristSpots from './pages/TouristSpots';
import History from './pages/History';
import Statistics from './pages/Statistics';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              🌍 World Tourism
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/spots" className="nav-link">Tourist Spots</Link>
              </li>
              <li className="nav-item">
                <Link to="/history" className="nav-link">History</Link>
              </li>
              <li className="nav-item">
                <Link to="/statistics" className="nav-link">Statistics</Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spots" element={<TouristSpots />} />
          <Route path="/history" element={<History />} />
          <Route path="/statistics" element={<Statistics />} />
        </Routes>

        <footer className="footer">
          <p>&copy; 2024 World Tourism. Explore the world's most amazing destinations.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
