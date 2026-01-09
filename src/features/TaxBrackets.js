import React from "react";
import "../styles/Brackets.css";

function TaxBrackets() {
  return (
    <div className="brackets-container">
      <h2>Tax Brackets</h2>
      <ul>
        <li>0 - 20,000: 10%</li>
        <li>20,001 - 50,000: 20%</li>
        <li>50,001 and above: 30%</li>
      </ul>
    </div>
  );
}

export default TaxBrackets;
