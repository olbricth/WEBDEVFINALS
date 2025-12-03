import React, { useState } from "react"
import Sidebar from "./components/Sidebar.jsx"
import Header from "./components/Header.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Users from "./pages/Users.jsx"
import Analytics from "./pages/Analytics.jsx"
import Settings from "./pages/Settings.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import { useAuth } from "./context/AuthContext.jsx"   // ✅ use context

export default function App() {
  const { token } = useAuth()   // ✅ read token from context
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedPage, setSelectedPage] = useState("Dashboard")
  const [showRegister, setShowRegister] = useState(false)

  const renderPage = () => {
    switch (selectedPage) {
      case "Dashboard": return <Dashboard />
      case "Users": return <Users />
      case "Analytics": return <Analytics />
      case "Settings": return <Settings />
      default: return <Dashboard />
    }
  }

  if (!token) {
    return showRegister ? (
      <Register onRegisterSuccess={() => setShowRegister(false)} />
    ) : (
      <Login onSwitchToRegister={() => setShowRegister(true)} />
    )
  }

  return (
    <div className="app-container">
      {sidebarOpen && (
        <Sidebar selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
      )}
      <div className="main-content">
        <Header
          sidebarOpen={sidebarOpen}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        {renderPage()}
      </div>

      <style>
        {`
          .app-container {
            display: flex;
            min-height: 100vh;
            background-color: #f1f5f9;
            font-family: sans-serif;
          }
          .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
          }
        `}
      </style>
    </div>
  )
}