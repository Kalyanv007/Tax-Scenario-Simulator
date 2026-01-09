import React, { useState } from "react";

function Armstrong() {
  const [number, setNumber] = useState(""); // State to store the input number
  const [result, setResult] = useState(""); // State to store the result

  const checkArmstrong = () => {
    const numStr = number.toString(); // Convert number to string to get length
    const length = numStr.length; // Get the number of digits
    let temp = parseInt(number, 10); // Convert input to integer
    let sum = 0;

    // Calculate the sum of digits raised to the power of length
    while (temp > 0) {
      const rem = temp % 10; // Get the last digit
      sum += Math.pow(rem, length); // Add the digit raised to the power of length
      temp = Math.floor(temp / 10); // Remove the last digit
    }

    // Check if the sum equals the original number
    if (sum === parseInt(number, 10)) {
      setResult("Yes, it is an Armstrong number.");
    } else {
      setResult("No, it is not an Armstrong number.");
    }
  };

  return (
    <div>
      <h1>Armstrong Number Checker</h1>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)} // Update the number state
        placeholder="Enter a number"
      />
      <button onClick={checkArmstrong}>Check</button>
      <h2>{result}</h2>
    </div>
  );
}

export default Armstrong;