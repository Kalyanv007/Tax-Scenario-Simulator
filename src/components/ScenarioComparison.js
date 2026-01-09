import React, { useState } from 'react';
import './ScenarioComparison.css';

const ScenarioComparison = ({ scenarios, setScenarios }) => {
  const [activeScenario, setActiveScenario] = useState(1);

  const calculateTax = (income, deductions) => {
    const taxableIncome = income - Math.min(deductions, 150000);
    if (taxableIncome <= 500000) return 0;
    if (taxableIncome <= 750000) return (taxableIncome - 500000) * 0.1;
    if (taxableIncome <= 1000000) return 25000 + (taxableIncome - 750000) * 0.15;
    return 62500 + (taxableIncome - 1000000) * 0.3;
  };

  const updateScenario = (id, field, value) => {
    setScenarios(scenarios.map(sc => 
      sc.id === id 
        ? { ...sc, [field]: Number(value), tax: calculateTax(
            field === 'income' ? Number(value) : sc.income,
            field === 'deductions' ? Number(value) : sc.deductions
          )}
        : sc
    ));
  };

  return (
    <div className="comparison-container">
      <div className="scenario-tabs">
        {scenarios.map(sc => (
          <div 
            key={sc.id}
            className={`tab ${activeScenario === sc.id ? 'active' : ''}`}
            onClick={() => setActiveScenario(sc.id)}
          >
            {sc.name}
          </div>
        ))}
        <div 
          className="tab add-tab"
          onClick={() => setScenarios([...scenarios, {
            id: scenarios.length + 1,
            name: `Scenario ${scenarios.length + 1}`,
            income: 0,
            deductions: 0,
            tax: 0
          }])}
        >
          +
        </div>
      </div>

      {scenarios.map(sc => (
        <div 
          key={sc.id} 
          className={`scenario-editor ${activeScenario === sc.id ? 'active' : ''}`}
        >
          <div className="input-group">
            <label>SCENARIO NAME</label>
            <input
              type="text"
              value={sc.name}
              onChange={(e) => updateScenario(sc.id, 'name', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>INCOME (₹)</label>
            <input
              type="number"
              value={sc.income}
              onChange={(e) => updateScenario(sc.id, 'income', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>DEDUCTIONS (₹)</label>
            <input
              type="number"
              value={sc.deductions}
              onChange={(e) => updateScenario(sc.id, 'deductions', e.target.value)}
            />
          </div>
          <div className="result-display">
            ESTIMATED TAX: ₹{sc.tax.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScenarioComparison;