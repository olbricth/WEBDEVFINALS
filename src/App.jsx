import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Products from './pages/Products'

export default function App() {
  // Dashboard shows first by default
  const [selectedPage, setSelectedPage] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="app">
      {sidebarOpen && (
        <Sidebar selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
      )}

      <div className="main">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="content">
          {selectedPage === 'Dashboard' && <Dashboard />}
          {selectedPage === 'Home' && <Home />}
          {selectedPage === 'Products' && <Products />}
        </main>
      </div>

      <style>
        {`
          * { font-family: sans-serif; }
          .app { display: flex; height: 100vh; width: 100vw; background-color: #f8fafc; }
          .main { flex: 1; display: flex; flex-direction: column; }
          .content { flex: 1; overflow-y: auto; }
        `}
      </style>
    </div>
  )
}