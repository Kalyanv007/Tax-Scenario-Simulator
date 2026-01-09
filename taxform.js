import React, { useState } from 'react';

const TaxForm = ({ setTax }) => {
  const [income, setIncome] = useState('');
  const [deductions, setDeductions] = useState('');

  const calculateTax = () => {
    const taxSlabs = [
      { min: 0, max: 250000, rate: 0 },
      { min: 250001, max: 500000, rate: 5 },
      { min: 500001, max: 1000000, rate: 20 },
      { min: 1000001, max: Infinity, rate: 30 }
    ];

    const taxableIncome = parseFloat(income) - (parseFloat(deductions) || 0);
    let tax = 0;
    taxSlabs.forEach(slab => {
      if (taxableIncome > slab.min) {
        tax += (Math.min(taxableIncome, slab.max) - slab.min) * (slab.rate / 100);
      }
    });
    setTax(tax);
  };

  return (
    <div className="tax-form">
      <h2>Enter Your Details</h2>
      <input
        type="number"
        placeholder="Income (₹)"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />
      <input
        type="number"
        placeholder="Deductions (₹)"
        value={deductions}
        onChange={(e) => setDeductions(e.target.value)}
      />
      <button onClick={calculateTax}>Calculate Tax</button>
    </div>
  );
};

export default TaxForm;

/* Main container */
.app {
    max-width: 600px;
    margin: 20px auto;
    padding: 20px;
    font-family: Arial, sans-serif;
    text-align: center;
  }
  
  /* Form styling */
  .tax-form {
    margin-bottom: 30px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
  
  .tax-form label {
    display: block;
    margin: 10px 0;
    text-align: left;
  }
  
  .tax-form input {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  
  .tax-form button {
    margin-top: 15px;
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  /* Chart container */
  .chart-container {
    margin-top: 20px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }

  /* Main container */
.app {
    max-width: 600px;
    margin: 20px auto;
    padding: 20px;
    font-family: Arial, sans-serif;
    text-align: center;
  }
  
  /* Form styling */
  .tax-form {
    margin-bottom: 30px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
  
  .tax-form label {
    display: block;
    margin: 10px 0;
    text-align: left;
  }
  
  .tax-form input {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  
  .tax-form button {
    margin-top: 15px;
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  
  /* Chart container */
  .chart-container {
    margin-top: 20px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }