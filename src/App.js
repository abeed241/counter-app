import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [values, setValues] = useState([]);
  const [ascending, setAscending] = useState(true);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  const addValue = () => {
    if (count > 0) {
      setValues([...values, count]);
      setCount(0);
    }
  };

  const toggleSort = () => {
    setAscending(!ascending);
  };

  const sortedValues = [...values].sort((a, b) =>
    ascending ? a - b : b - a
  );

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20, fontFamily: "Arial" }}>
      <h1>Counter App</h1>
      <div style={{ fontSize: 24, marginBottom: 10 }}>
        <button onClick={decrement} style={{ fontSize: 20 }}>–</button>
        <span style={{ margin: "0 20px" }}>{count}</span>
        <button onClick={increment} style={{ fontSize: 20 }}>+</button>
      </div>
      <button onClick={addValue} style={{ marginBottom: 10 }}>
        Add
      </button>
      <button onClick={toggleSort} style={{ marginLeft: 10 }}>
        Sort {ascending ? "↓" : "↑"}
      </button>
      <ul>
        {sortedValues.map((val, i) => (
          <li key={i}>{val}</li>
        ))}
      </ul>
    </div>
  );
}
