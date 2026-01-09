.App {
    text-align: center;
    padding: 20px;
    font-family: Arial, sans-serif;
  }
  
  h1 {
    color: #333;
  }
  
  .item-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
  }
  
  .item {
    background-color: #f9f9f9;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 15px;
    width: 200px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .item h3 {
    margin-bottom: 10px;
    color: #555;
  }
  
  .item input {
    width: 100%;
    padding: 8px;
    margin-top: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  
  button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
  }
  
  button:hover {
    background-color: #218838;
  }
  
  .bill-summary {
    margin-top: 20px;
    padding: 15px;
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .bill-summary h2 {
    color: #333;
  }

  import React, { useState } from "react";
  import "./App.css";
  
  // Functional Component: Main App
  function App() {
    // Jewelry items with their prices
    const jewelryItems = [
      { id: 1, name: "Gold Ring", price: 500 },
      { id: 2, name: "Silver Necklace", price: 300 },
      { id: 3, name: "Diamond Earrings", price: 1000 },
      { id: 4, name: "Pearl Bracelet", price: 200 },
    ];
  
    // State to track selected items and quantities
    const [selectedItems, setSelectedItems] = useState({});
    const [totalBill, setTotalBill] = useState(0);
  
    // Handle quantity change for an item
    const handleQuantityChange = (id, quantity) => {
      setSelectedItems((prev) => ({
        ...prev,
        [id]: quantity,
      }));
    };
  
    // Calculate the total bill
    const calculateBill = () => {
      let total = 0;
      for (const [id, quantity] of Object.entries(selectedItems)) {
        const item = jewelryItems.find((item) => item.id === parseInt(id));
        if (item && quantity > 0) {
          total += item.price * quantity;
        }
      }
      setTotalBill(total);
    };
  
    return (
      <div className="App">
        <h1>Jewel Shop Bill Calculator</h1>
        <div className="item-list">
          {jewelryItems.map((item) => (
            <div key={item.id} className="item">
              <h3>{item.name}</h3>
              <p>Price: ${item.price}</p>
              <input
                type="number"
                min="0"
                placeholder="Quantity"
                value={selectedItems[item.id] || ""}
                onChange={(e) =>
                  handleQuantityChange(item.id, parseInt(e.target.value))
                }
              />
            </div>
          ))}
        </div>
        <button onClick={calculateBill}>Calculate Bill</button>
        <BillSummary totalBill={totalBill} />
      </div>
    );
  }
  
  // Class Component: Bill Summary
  class BillSummary extends React.Component {
    render() {
      const { totalBill } = this.props;
      return (
        <div className="bill-summary">
          <h2>Bill Summary</h2>
          <p>Total Bill: ${totalBill}</p>
        </div>
      );
    }
  }
  
  export default App;
  
  