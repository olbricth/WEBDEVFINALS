export default function Sidebar({ selectedPage, setSelectedPage }) {
  const navItems = [
    { label: 'Home', emoji: '🏠' },
    { label: 'Products', emoji: '👜' },
  ]

  return (
    <aside className="sidebar">
      <div className="logo"><h2>Webdev2</h2></div>
      <ul className="nav">
        {navItems.map(({ label, emoji }) => (
          <li
            key={label}
            onClick={() => setSelectedPage(label)}
            className={`nav-item ${selectedPage === label ? 'active' : ''}`}
          >
            <span>{emoji}</span>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <style>
        {`
          .sidebar {
            width: 240px;
            background-color: #1e293b;
            color: #fff;
            padding: 30px 20px;
            height: 100vh;
            box-sizing: border-box;
            position: sticky;
            top: 0;
          }
          .logo {
            margin-bottom: 30px;
          }
          .nav {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .nav-item {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px;
            margin: 12px 0;
            border-radius: 6px;
            cursor: pointer;
            color: #e2e8f0;
            background-color: #1e293b;
            transition: background-color 0.2s;
          }
          .nav-item:hover {
            background-color: #0f172a;
            color: #fff;
          }
          .nav-item.active {
            background-color: #0f172a;
            color: #fff;
          }
        `}
      </style>
    </aside>
  )
}