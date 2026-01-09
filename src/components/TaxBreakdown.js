import React, { useState } from 'react';
import './TaxBreakdown.css';

const TaxBreakdown = () => {
  const [inputs, setInputs] = useState({
    income: 750000,
    deductions: 150000,
    regime: 'new'
  });

  const handleChange = (e) => {
    setInputs({...inputs, [e.target.name]: e.target.value});
  };

  const calculateBreakdown = () => {
    const { income, deductions, regime } = inputs;
    const taxableIncome = income - deductions;
    
    if (regime === 'old') {
      return [
        { range: '0 - 2,50,000', rate: '0%', amount: 0 },
        { range: '2,50,001 - 5,00,000', rate: '5%', amount: Math.max(0, Math.min(taxableIncome, 500000) - 250000) * 0.05 },
        { range: '5,00,001 - 10,00,000', rate: '20%', amount: Math.max(0, Math.min(taxableIncome, 1000000) - 500000) * 0.2 },
        { range: '10,00,001+', rate: '30%', amount: Math.max(0, taxableIncome - 1000000) * 0.3 }
      ];
    } else {
      return [
        { range: '0 - 250,000', rate: '0%', amount: 0 },
        { range: '2,50,001 - 5,00,000', rate: '5%', amount: Math.max(0, Math.min(taxableIncome, 500000) - 250000) * 0.05 },
        { range: '5,00,001 - 7,50,000', rate: '10%', amount: Math.max(0, Math.min(taxableIncome, 750000) - 500000) * 0.1 },
        { range: '7,50,001 - 10,00,000', rate: '15%', amount: Math.max(0, Math.min(taxableIncome, 1000000) - 750000) * 0.15 },
        { range: '10,00,001 - 12,50,000', rate: '20%', amount: Math.max(0, Math.min(taxableIncome, 1250000) - 1000000) * 0.2 },
        { range: '12,50,001+', rate: '30%', amount: Math.max(0, taxableIncome - 1250000) * 0.3 }
      ];
    }
  };

  const breakdown = calculateBreakdown();
  const totalTax = breakdown.reduce((sum, slab) => sum + slab.amount, 0);

  return (
    <div className="breakdown-container">
      <div className="input-section">
        <div className="input-group">
          <label>TAX REGIME</label>
          <select name="regime" value={inputs.regime} onChange={handleChange}>
            <option value="new">New Regime</option>
            <option value="old">Old Regime</option>
          </select>
        </div>
        <div className="input-group">
          <label>INCOME (₹)</label>
          <input
            type="number"
            name="income"
            value={inputs.income}
            onChange={handleChange}
          />
        </div>
        <div className="input-group">
          <label>DEDUCTIONS (₹)</label>
          <input
            type="number"
            name="deductions"
            value={inputs.deductions}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="result-section">
        <div className="slabs-header">
          <span>INCOME RANGE</span>
          <span>TAX RATE</span>
          <span>AMOUNT</span>
        </div>
        {breakdown.map((slab, index) => (
          <div key={index} className="slab-row">
            <span>₹{slab.range}</span>
            <span>{slab.rate}</span>
            <span>₹{slab.amount.toLocaleString()}</span>
          </div>
        ))}
        <div className="total-row">
          <span>TOTAL TAX</span>
          <span></span>
          <span>₹{totalTax.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default TaxBreakdown;
