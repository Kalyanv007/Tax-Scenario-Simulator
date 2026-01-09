import React, { useState } from 'react';
import './BasicCalculator.css';

const BasicCalculator = ({ setTax }) => {
  const [inputs, setInputs] = useState({
    income: '',
    deductions: '',
    ageGroup: 'below-60'
  });

  const handleChange = (e) => {
    setInputs({...inputs, [e.target.name]: e.target.value});
  };

  const calculateTax = () => {
    const { income, deductions, ageGroup } = inputs;
    const taxableIncome = Number(income) - Math.min(Number(deductions), 150000);
    
    let tax = 0;
    let rebate = 0;

    if (ageGroup === 'below-60') {
      
      if (taxableIncome > 1000000) {
        tax = 112500 + (taxableIncome - 1000000) * 0.3;
      } else if (taxableIncome > 500000) {
        tax = 12500 + (taxableIncome - 500000) * 0.2;
      } else if (taxableIncome > 250000) {
        tax = (taxableIncome - 250000) * 0.05;
      }
      
      if (taxableIncome <= 500000) {
        rebate = Math.min(tax, 12500);
      }
    } 
    else if (ageGroup === '60-80') {
      
      if (taxableIncome > 1000000) {
        tax = 110000 + (taxableIncome - 1000000) * 0.3;
      } else if (taxableIncome > 500000) {
        tax = 10000 + (taxableIncome - 500000) * 0.2;
      } else if (taxableIncome > 300000) {
        tax = (taxableIncome - 300000) * 0.05;
      }
      
      if (taxableIncome <= 500000) {
        rebate = Math.min(tax, 12500);
      }
    } 
    else {
      
      if (taxableIncome > 1000000) {
        tax = 100000 + (taxableIncome - 1000000) * 0.3;
      } else if (taxableIncome > 500000) {
        tax = (taxableIncome - 500000) * 0.2;
      }
      
      if (taxableIncome <= 500000) {
        rebate = tax; 
      }
    }

    
    const totalTax = Math.round((tax - rebate) * 1.04);

    setTax(totalTax);
  };

  return (
    <div className="calculator-form">
      <div className="input-group">
        <label>ANNUAL INCOME (₹)</label>
        <input
          type="number"
          name="income"
          value={inputs.income}
          onChange={handleChange}
          placeholder="Enter gross income"
        />
      </div>
      
      <div className="input-group">
        <label>DEDUCTIONS UNDER 80C (₹)</label>
        <input
          type="number"
          name="deductions"
          value={inputs.deductions}
          onChange={handleChange}
          placeholder="Max ₹1.5 lakh"
          max="150000"
        />
      </div>
      
      <div className="input-group">
        <label>AGE GROUP</label>
        <select 
          name="ageGroup" 
          value={inputs.ageGroup}
          onChange={handleChange}
        >
          <option value="below-60">Below 60 years</option>
          <option value="60-80">60-80 years (Senior Citizen)</option>
          <option value="above-80">Above 80 years (Super Senior)</option>
        </select>
      </div>
      
      <button onClick={calculateTax}>CALCULATE TAX</button>
    </div>
  );
};

export default BasicCalculator;