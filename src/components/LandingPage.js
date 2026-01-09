import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-header">
        <h1>TAX SCENARIO SIMULATOR</h1>
        <p>Analyze your tax liability across multiple financial scenarios</p>
      </div>
      
      <div className="options-grid">
        <div className="option-card" onClick={() => navigate('/basic')}>
          <h2>BASIC CALCULATOR</h2>
          <p>Quick tax estimate with single scenario</p>
          <div className="card-arrow">→</div>
        </div>
        
        <div className="option-card" onClick={() => navigate('/compare')}>
          <h2>SCENARIO COMPARISON</h2>
          <p>Compare multiple financial situations</p>
          <div className="card-arrow">→</div>
        </div>
        
        <div className="option-card" onClick={() => navigate('/breakdown')}>
          <h2>DETAILED BREAKDOWN</h2>
          <p>Slab-wise tax calculation analysis</p>
          <div className="card-arrow">→</div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;