import React, { useState } from "react";

function StepCounter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const containerStyle = {
    backgroundColor: "#e6f4ea",
    border: "1px solid #cce3d4",
    borderRadius: "10px",
    padding: "20px",
    margin: "20px auto",
    width: "300px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    color: "#2f4f4f"
  };

  const inputStyle = {
    padding: "8px",
    width: "100%",
    marginTop: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  };

  const buttonStyle = {
    padding: "8px 12px",
    marginTop: "10px",
    backgroundColor: "#a5d6a7",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    color: "#2f4f4f"
  };

  return (
    <div style={containerStyle}>
      <h2>Step Counter</h2>
      <p>Count: {count}</p>
      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
        style={inputStyle}
      />
      <button style={buttonStyle} onClick={() => setCount(count + step)}>
        Add
      </button>
    </div>
  );
}

export default StepCounter;