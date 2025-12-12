import React from "react";
import { Link } from "react-router-dom";
import rizentralogo from "../images/rizentralogo.png"; // import logo

export default function Sidebar() {
  return (
    <>
      <aside style={styles.sidebar}>
        {/* Logo image at the top */}
        <img src={rizentralogo} alt="RIZENTRA Logo" style={styles.logoImage} />

        {/* Keep the h2 below the logo */}
        <h2 style={styles.logo}>RIZENTRA</h2>

        <nav style={styles.nav}>
          <Link to="/dashboard" className="navItem">📊 Dashboard</Link>
          <Link to="/rice" className="navItem">🍚 Rice Stock</Link>
          <Link to="/transactions" className="navItem">💰 Transactions</Link>
          <Link to="/users" className="navItem">👥 User Management</Link>
        </nav>
      </aside>

      {/* Inline CSS for hover effects */}
      <style>
        {`
          .navItem {
            color: #3B2F0A;
            text-decoration: none;
            font-weight: 600;
            font-size: 16px;
            padding: 10px 14px;
            border-radius: 8px;
            transition: background-color 0.2s ease, transform 0.1s ease;
            display: flex;
            align-items: center;
            gap: 8px;
            font-family: Inter, system-ui, sans-serif; /* match Dashboard font */
          }
          .navItem:hover {
            background-color: #e0d9c8;
            transform: translateX(4px);
          }
        `}
      </style>
    </>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    backgroundColor: "#F5F3EB",
    color: "#3B2F0A",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid #e5e7eb",
    boxShadow: "2px 0 6px rgba(0,0,0,0.05)",
    fontFamily: "Inter, system-ui, sans-serif", // match Dashboard font
  },
  logoImage: {
    width: "140px",
    margin: "0 auto 16px",
    display: "block",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "32px",
    color: "#3B2F0A",
    textAlign: "center",
    letterSpacing: "1px",
    fontFamily: "Inter, system-ui, sans-serif", // match Dashboard font
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
};