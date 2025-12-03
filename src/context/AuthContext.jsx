import { createContext, useState, useContext } from "react"

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // ✅ Start with null so app always shows login/register first
  const [token, setToken] = useState(null)

  function login(newToken) {
    setToken(newToken)
    localStorage.setItem("token", newToken)   // still save token for persistence
  }

  function logout() {
    setToken(null)
    localStorage.removeItem("token")          // clear token on logout
  }

  const authData = { token, login, logout }

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)