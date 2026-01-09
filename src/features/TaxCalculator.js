import React, { useState } from "react";
import "../styles/Calculator.css";

function TaxCalculator() {
  const [income, setIncome] = useState("");
  const [tax, setTax] = useState(null);

  function calculateTax() {
    let calculatedTax = 0;
    if (income > 50000) calculatedTax = income * 0.3;
    else if (income > 20000) calculatedTax = income * 0.2;
    else calculatedTax = income * 0.1;
    setTax(calculatedTax);
  }

  return (
    <div className="calculator-container">
      <h2>Tax Calculator</h2>
      <input 
        type="number" 
        placeholder="Enter your income" 
        value={income} 
        onChange={(e) => setIncome(e.target.value)} 
      />
      <button onClick={calculateTax}>Calculate Tax</button>
      {tax !== null && <p>Your estimated tax: ${tax}</p>}
    </div>
  );
}

export default TaxCalculator;
