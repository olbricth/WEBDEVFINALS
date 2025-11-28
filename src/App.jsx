import React from "react";
import ProfileList from "./components/ProfileList";
import StepCounter from "./components/StepCounter";
import ProductInfo from "./components/ProductInfo";

function App() {
  const appStyle = {
    minHeight: "100vh",
    backgroundColor: "#f0fdf4",
    padding: "30px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  };

  const titleStyle = {
    color: "#2e7d32",
    marginBottom: "30px"
  };

  const rowStyle = {
    display: "flex",
    gap: "30px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "20px"
  };

  return (
    <div style={appStyle}>
      <h1 style={titleStyle}>ReactJS Laboratory Tasks</h1>
      <ProfileList />
      <div style={rowStyle}>
        <StepCounter />
        <ProductInfo
          name="Laptop"
          price={1200}
          details="This laptop has 16GB RAM, 512GB SSD, and a powerful processor."
        />
      </div>
    </div>
  );
}

export default App;