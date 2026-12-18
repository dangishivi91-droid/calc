
import { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");

  const calculate = (value) => {
    setNumber(number + value);
  };

  const result = () => {
    try {
      setNumber(String(Function('"use strict"; return (' + number + ')')()));
    } catch {
      setNumber("Error");
    }
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input type="text" value={number} readOnly />

      <div className="buttons">
        {["7", "8", "9", "/",
          "4", "5", "6", "*",
          "1", "2", "3", "-",
          "0", ".", "=", "+",
          "C"].map((item) => (
          <button
            key={item}
            onClick={() => {
              if (item === "C") setNumber("");
              else if (item === "=") result();
              else calculate(item);
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
