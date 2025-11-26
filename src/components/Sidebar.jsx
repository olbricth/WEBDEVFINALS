import React from 'react';

export default function Sidebar({ selectedPage, setSelectedPage, showSearch }) {
  const navItems = [
    { label: 'Dashboard', icon: DashboardIcon },
    { label: 'Users', icon: UsersIcon },
    { label: 'Analytics', icon: AnalyticsIcon },
    { label: 'Settings', icon: SettingsIcon },
  ];

  const styles = {
    sidebar: {
      width: '240px',
      backgroundColor: '#1e293b',
      color: '#fff',
      padding: '30px 20px',
      height: '100vh',
      boxSizing: 'border-box',
      position: 'sticky',
      top: 0,
    },
    logo: {
      fontSize: '26px',
      fontWeight: 'bold',
      marginBottom: '30px',
    },
    searchWrap: {
      display: showSearch ? 'flex' : 'none',
      alignItems: 'center',
      backgroundColor: '#0f172a',
      borderRadius: '8px',
      padding: '8px 10px',
      marginBottom: '22px',
      gap: '8px',
    },
    searchInput: {
      flex: 1,
      background: 'transparent',
      color: '#cbd5e1',
      border: 'none',
      outline: 'none',
      fontSize: '14px',
    },
    navList: {
      listStyle: 'none',
      padding: 0,
    },
    navItem: {
      margin: '12px 0',
      cursor: 'pointer',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px',
      borderRadius: '6px',
      backgroundColor: '#1e293b',
      color: '#e2e8f0',
    },
    active: {
      backgroundColor: '#0f172a',
    },
  };

  return (
    <aside style={styles.sidebar}>
      <h2 style={styles.logo}>WebDev2</h2>
      <div style={styles.searchWrap}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search"
          style={styles.searchInput}
          aria-label="Search"
        />
      </div>
      <ul style={styles.navList}>
        {navItems.map(({ label, icon: Icon }) => (
          <li
            key={label}
            style={{
              ...styles.navItem,
              ...(selectedPage === label ? styles.active : {}),
            }}
            onClick={() => setSelectedPage(label)}
          >
            <Icon />
            {label}
          </li>
        ))}
      </ul>
    </aside>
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
function DashboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="7" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="13" y="3" width="8" height="11" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="3" y="12" width="8" height="9" stroke="#cbd5e1" strokeWidth="2" />
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="8" cy="8" r="4" stroke="#cbd5e1" strokeWidth="2" />
      <circle cx="17" cy="11" r="3" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M3 21c0-3.5 3-6 6.5-6" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M12 21c0-2.5 2.2-4.5 5-4.5" stroke="#cbd5e1" strokeWidth="2" />
    </svg>
  );
}
function AnalyticsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 20V10" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M10 20V4" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M16 20V12" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M22 20V8" stroke="#cbd5e1" strokeWidth="2" />
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M19.4 12a7.4 7.4 0 0 0-.3-1.7l2.1-1.6-2-3.4-2.5.7a7.6 7.6 0 0 0-1.5-1L12 2 9.8 4a7.6 7.6 0 0 0-1.5 1l-2.5-.7-2 3.4 2.1 1.6a7.4 7.4 0 0 0-.3 1.7c0 .6.1 1.2.3 1.7L3.8 15l2 3.4 2.5-.7c.4.4.9.7 1.5 1L12 22l2.2-2a7.6 7.6 0 0 0 1.5-1l2.5.7 2-3.4-2.1-1.6c.2-.5.3-1.1.3-1.7Z" stroke="#cbd5e1" strokeWidth="1.8" />
    </svg>
  );
}