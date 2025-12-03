import React from 'react';
import { useAuth } from '../context/AuthContext'; // ✅ import context

export default function Header({ sidebarOpen, toggleSidebar }) {
  const { logout } = useAuth(); // ✅ get logout function

  const styles = {
    header: {
      padding: '24px 30px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    left: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    hamburger: {
      width: '36px',
      height: '36px',
      borderRadius: '8px',
      border: '1px solid #e2e8f0',
      backgroundColor: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    },
    right: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
    },
    searchWrap: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#f1f5f9',
      borderRadius: '8px',
      padding: '6px 10px',
      gap: '8px',
      border: '1px solid #e2e8f0',
    },
    searchInput: {
      flex: 1,
      background: 'transparent',
      color: '#334155',
      border: 'none',
      outline: 'none',
      fontSize: '14px',
    },
    bellWrap: {
      width: '36px',
      height: '36px',
      borderRadius: '18px',
      border: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
      cursor: 'pointer',
      position: 'relative',
    },
    badge: {
      position: 'absolute',
      top: '-4px',
      right: '-4px',
      backgroundColor: '#ef4444',
      color: '#fff',
      fontSize: '10px',
      borderRadius: '10px',
      padding: '2px 5px',
    },
    avatar: {
      width: '36px',
      height: '36px',
      borderRadius: '18px',
      backgroundColor: '#1e293b',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
      fontSize: '13px',
      letterSpacing: '0.4px',
    },
    logoutBtn: {
      padding: '8px 14px',
      backgroundColor: '#ef4444',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 500,
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.left}>
        <button style={styles.hamburger} onClick={toggleSidebar}>
          <HamburgerIcon />
        </button>
      </div>
      <div style={styles.right}>
        <div style={styles.searchWrap}>
          <SearchIcon />
          <input
            type="text"
            placeholder="Search"
            style={styles.searchInput}
            aria-label="Search"
          />
        </div>
        <div style={styles.bellWrap}>
          <BellIcon />
          <span style={styles.badge}>3</span>
        </div>
        <div style={styles.avatar}>OG</div>
        <button style={styles.logoutBtn} onClick={logout}>Logout</button>
      </div>
    </header>
  );
}

function HamburgerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="#94a3b8" strokeWidth="2" />
      <line x1="16.65" y1="16.65" x2="21" y2="21" stroke="#94a3b8" strokeWidth="2" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" fill="#334155" />
      <path d="M6 16h12l-1.2-1.5A6.5 6.5 0 0 1 16.5 9V8a4.5 4.5 0 0 0-9 0v1a6.5 6.5 0 0 1-0.3 2.4L6 16Z" stroke="#334155" strokeWidth="2" />
    </svg>
  );
}