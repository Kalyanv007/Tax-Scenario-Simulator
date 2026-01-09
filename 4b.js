import React from "react";
import "./App.css";
import johnImage from "./Screenshot 2025-03-05 at 4.55.41 PM.png";
import ObrienImage from "./Screenshot 2025-03-05 at 5.01.34 PM.png";

// Functional Component: Identity (ID)
function Identity({ firstName, lastName, gender, height, birth, picture, children }) {
  // Validation function
  function validateProps() {
    if (typeof firstName !== "string") {
      alert("Error: firstName should be a string.");
      return false;
    }
    if (typeof lastName !== "string") {
      alert("Error: lastName should be a string.");
      return false;
    }
    if (gender !== "male" && gender !== "female") {
      alert("Error: gender should be 'male' or 'female'.");
      return false;
    }
    if (typeof height !== "number") {
      alert("Error: height should be a number.");
      return false;
    }
    if (!(birth instanceof Date) || isNaN(birth.getTime())) {
      alert("Error: birth should be a valid date.");
      return false;
    }
    if (typeof picture !== "string") {
      alert("Error: picture should be a string (URL or file path).");
      return false;
    }
    return true;
  }

  // Call validation before rendering
  if (!validateProps()) {
    return null; // Stop rendering if validation fails
  }

  return (
    <div className="id-card">
      <div className="id-picture">
        <img src={picture} alt={`${firstName} ${lastName}`} />
      </div>
      <div className="id-info">
        <h2>{firstName} {lastName}</h2>
        <p><strong>Gender:</strong> {gender}</p>
        <p><strong>Height:</strong> {height}m</p>
        <p><strong>Birth:</strong> {birth.toDateString()}</p>
        {children}
      </div>
    </div>
  );
}

function App() {
  const person1 = {
    firstName: "John",
    lastName: "Doe",
    gender: "male",
    height: 1.78,
    birth: new Date(1992, 6, 14), // Note: Months are 0-indexed in JavaScript
    picture: johnImage,
  };

  const person2 = {
    firstName: "Obrien",
    lastName: "Delores",
    gender: "female",
    height: 1.72,
    birth: new Date(1993, 4, 11), // Note: Months are 0-indexed in JavaScript
    picture: ObrienImage,
  };

  return (
    <div className="App">
      <h1>Identity Cards</h1>
      <Identity {...person1}>
        <p><strong>Additional Info:</strong> This is John Doe's ID.</p>
      </Identity>
      <Identity {...person2}>
        <p><strong>Additional Info:</strong> This is Obrien Delores's ID.</p>
      </Identity>
    </div>
  );
}

export default App;

.App {
  text-align: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #333;
}

.id-card {
  display: flex;
  align-items: center;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin: 20px auto;
  max-width: 500px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.id-picture img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 2px solid #ccc;
}

.id-info {
  margin-left: 20px;
  text-align: left;
}

.id-info h2 {
  margin: 0;
  color: #555;
}

.id-info p {
  margin: 5px 0;
  color: #333;
}