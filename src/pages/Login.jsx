import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!registeredUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (
      registeredUser.username === username &&
      registeredUser.password === password
    ) {
      login("rizentra-token", registeredUser);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials. Try again.");
    }
  }

  return (
    <div style={styles.page}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h1 style={styles.title}>🌾 Rizentra</h1>
        <p style={styles.sub}>Sign in to manage rice trading</p>

        <label style={styles.label}>Username</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label style={styles.label}>Password</label>
        <input
          style={styles.input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit" style={styles.buttonPrimary}>Login</button>
        <Link to="/register" style={styles.link}>Register</Link>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#ECE2CB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "30px",
  },
  form: {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "32px",
    boxShadow: "0 10px 30px rgba(2, 6, 23, 0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    textAlign: "center",
    color: "#0f172a",
  },
  sub: {
    margin: "0 0 20px",
    fontSize: "14px",
    textAlign: "center",
    color: "#64748b",
  },
  label: { fontSize: "14px", fontWeight: "500", color: "#334155" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
  },
  buttonPrimary: {
    padding: "12px",
    backgroundColor: "#166534",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "15px",
  },
  link: {
    textAlign: "center",
    color: "#166534",
    fontWeight: "600",
    textDecoration: "none",
    marginTop: "10px",
  },
};