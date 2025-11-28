import React from "react";
import ProfileCard from "./ProfileCard";

function ProfileList() {
  const containerStyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    padding: "20px",
    backgroundColor: "#f0fdf4"
  };

  const titleStyle = {
    textAlign: "center",
    color: "#2e7d32",
    marginBottom: "10px"
  };

  return (
    <div>
      <h2 style={titleStyle}>Profile List</h2>
      <div style={containerStyle}>
        <ProfileCard name="Alice" age={25} role="Developer" />
        <ProfileCard name="Bob" age={30} role="Designer" />
        <ProfileCard name="Charlie" age={35} role="Project Manager" />
      </div>
    </div>
  );
}

export default ProfileList;