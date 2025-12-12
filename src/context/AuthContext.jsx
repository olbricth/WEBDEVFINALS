import { createContext, useState, useContext } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  function login(newToken, userData) {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem("token", newToken);
    localStorage.setItem("registeredUser", JSON.stringify(userData));
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("registeredUser");
  }

  const authData = { token, user, login, logout };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ This is the missing export
export const useAuth = () => useContext(AuthContext);

const styles = {
  denied: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ECE2CB",
    fontFamily: "sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    padding: "32px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(2, 6, 23, 0.1)",
    textAlign: "center",
  },
  title: { fontSize: "22px", fontWeight: "700", color: "#ef4444", marginBottom: "12px" },
  sub: { fontSize: "14px", color: "#64748b", marginBottom: "20px" },
  button: {
    display: "inline-block",
    padding: "10px 16px",
    backgroundColor: "#166534",
    color: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
  },
};