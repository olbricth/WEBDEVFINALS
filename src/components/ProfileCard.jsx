import React from "react";

function ProfileCard({ name, age, role }) {
  const cardStyle = {
    backgroundColor: "#e6f4ea",
    border: "1px solid #cce3d4",
    borderRadius: "10px",
    padding: "15px",
    width: "200px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    color: "#2f4f4f"
  };

  const lineStyle = {
    margin: "5px 0"
  };

  return (
    <div style={cardStyle}>
      <p style={lineStyle}><strong>Name:</strong> {name}</p>
      <p style={lineStyle}><strong>Age:</strong> {age}</p>
      <p style={lineStyle}><strong>Role:</strong> {role}</p>
    </div>
  );
}

export default ProfileCard;