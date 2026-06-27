import React, { useState } from "react";
import useStore from "./store/store";
import "./App.css"; // CSS direct connect ho gayi bhai

function App() {
  const { count, increment, decrement, reset, incrementByAmount } = useStore();
  
  // Shuruat me empty string rakhenge taki input box clean rahe
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="app-container">
      <h1>Zustand Counter</h1>
      <div className="counter-value">{count}</div>
      
      <div className="btn-group">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </div>

      <div className="custom-input-section">
        <label htmlFor="IncrementByAmount">Increment By Amount</label>
        <div className="input-group">
          <input
            id="IncrementByAmount"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
            placeholder="0" // Jab khali ho toh 0 placeholder dikhega
          />
          <button onClick={() => incrementByAmount(inputValue || 0)}>
            Add Value
          </button>
        </div>
      </div>

      <button 
        onClick={reset} 
        style={{ 
          backgroundColor: '#dc2626', 
          borderColor: '#dc2626', 
          marginTop: '10px',
          width: '100%' 
        }}
      >
        Reset Counter
      </button>
    </div>
  );
}

export default App;