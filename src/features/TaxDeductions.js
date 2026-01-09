import React from "react";
import "../styles/Deductions.css";

function TaxDeductions() {
  return (
    <div className="deductions-container">
      <h2>Tax Deductions</h2>
      <p>Some common deductions:</p>
      <ul>
        <li>Charitable Donations</li>
        <li>Medical Expenses</li>
        <li>Retirement Savings Contributions</li>
      </ul>
    </div>
  );
}

export default TaxDeductions;
