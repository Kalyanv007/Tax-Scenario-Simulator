import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1>Welcome to the Tax Scenario Simulator</h1>
      <p>Select an option to proceed:</p>
      <button onClick={() => navigate("/calculator")}>Tax Calculator</button>
      <button onClick={() => navigate("/brackets")}>Tax Brackets</button>
      <button onClick={() => navigate("/deductions")}>Tax Deductions</button>
    </div>
  );
}

export default Landing;