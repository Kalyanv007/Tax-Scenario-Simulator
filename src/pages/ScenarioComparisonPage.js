import React, { useState } from 'react';
import ScenarioComparison from '../components/ScenarioComparison';
import './ScenarioComparisonPage.css';

const ScenarioComparisonPage = () => {
  const [scenarios, setScenarios] = useState([
    { id: 1, name: "Current", income: 750000, deductions: 150000, tax: 32500 },
    { id: 2, name: "Option 1", income: 900000, deductions: 200000, tax: 42000 }
  ]);

  return (
    <div className="scenario-comparison-page">
      <h1>Scenario Comparison</h1>
      <ScenarioComparison scenarios={scenarios} setScenarios={setScenarios} />
    </div>
  );
};

export default ScenarioComparisonPage;