import React, { useState } from 'react';
import BasicCalculator from '../components/BasicCalculator';
import './BasicCalculatorPage.css';

const BasicCalculatorPage = () => {
  const [tax, setTax] = useState(0);

  return (
    <div className="basic-calculator-page">
      <h1>Basic Tax Calculator</h1>
      <BasicCalculator setTax={setTax} />
      {tax > 0 && (
        <div className="result-container">
          <h2>Tax Liability</h2>
          <div className="tax-amount">₹{tax.toLocaleString()}</div>
        </div>
      )}
    </div>
  );
};

export default BasicCalculatorPage;