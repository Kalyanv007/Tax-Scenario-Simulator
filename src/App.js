import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import BasicCalculatorPage from './pages/BasicCalculatorPage';
import ScenarioComparisonPage from './pages/ScenarioComparisonPage';
import TaxBreakdownPage from './pages/TaxBreakdownPage';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/basic" element={<BasicCalculatorPage />} />
            <Route path="/compare" element={<ScenarioComparisonPage />} />
            <Route path="/breakdown" element={<TaxBreakdownPage />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>Tax Scenario Simulator © 2025</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;