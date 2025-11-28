import React, { useState } from "react";

function ProductInfo({ name, price, details }) {
  const [showDetails, setShowDetails] = useState(false);

  const productStyle = {
    backgroundColor: "#e6f4ea",
    border: "1px solid #cce3d4",
    borderRadius: "10px",
    padding: "20px",
    margin: "20px auto",
    width: "300px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    color: "#2f4f4f"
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
    <div style={productStyle}>
      <h2>{name}</h2>
      <p>Price: ${price}</p>
      <button style={buttonStyle} onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>
      {showDetails && <p>{details}</p>}
    </div>
  );
}

export default ProductInfo;