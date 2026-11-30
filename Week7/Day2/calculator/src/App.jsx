
import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("+");
  const [result, setResult] = useState(null);

  function calculate() {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      alert("Please enter both numbers!");
      return;
    }

    let answer;

    switch (operation) {
      case "+":
        answer = a + b;
        break;

      case "-":
        answer = a - b;
        break;

      case "*":
        answer = a * b;
        break;

      case "/":
        if (b === 0) {
          alert("Cannot divide by zero!");
          return;
        }
        answer = a / b;
        break;

      default:
        answer = 0;
    }

    setResult(answer);
  }

  return (
    <div className="calculator">
      <h2>React Calculator</h2>

      <div className="inputs">
        <input
          type="number"
          placeholder="First number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">×</option>
          <option value="/">÷</option>
        </select>

        <input
          type="number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <button onClick={calculate}>
        Calculate
      </button>

      <div className="result">
        {result !== null && (
          <h1>{result}</h1>
        )}
      </div>
    </div>
  );
}

export default App;
