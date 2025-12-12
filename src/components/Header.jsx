import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Header({ onToggleSidebar }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header style={styles.header}>
      {/* Left side: hamburger + search */}
      <div style={styles.left}>
        <span style={styles.hamburger} onClick={onToggleSidebar}>☰</span>
        <input type="text" placeholder="Search..." style={styles.search} />
      </div>

      {/* Right side: notifications + avatar + logout */}
      <div style={styles.right}>
        <div style={styles.bell}>
          🔔 <span style={styles.badge}>3</span>
        </div>
        <div style={styles.avatar}>👤</div>
        <button onClick={handleLogout} style={styles.logout}>Logout</button>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgb(245, 243, 235)22616",
    padding: "12px 24px",
    borderBottom: "1px solid #e2e8f0",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    marginBottom: "24px",
  },
  left: { display: "flex", alignItems: "center", gap: "20px" },
  hamburger: {
    fontSize: "22px",
    cursor: "pointer",
    padding: "6px 10px",
    borderRadius: "6px",
    backgroundColor: "#f1f5f9",
    transition: "background-color 0.2s ease",
  },
  search: {
    padding: "8px 12px",
    borderRadius: "20px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    width: "220px",
    outline: "none",
  },
  right: { display: "flex", alignItems: "center", gap: "20px" },
  bell: { position: "relative", fontSize: "20px", cursor: "pointer" },
  badge: {
    position: "absolute",
    top: "-6px",
    right: "-10px",
    backgroundColor: "#ef4444",
    color: "#fff",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
    fontWeight: "600",
  },
  avatar: {
    fontSize: "20px",
    cursor: "pointer",
    backgroundColor: "#f1f5f9",
    borderRadius: "50%",
    padding: "8px",
  },
  logout: {
    padding: "8px 14px",
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  },
};