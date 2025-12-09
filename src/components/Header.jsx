import { useAuth } from "../context/AuthContext"

export default function Header({ toggleSidebar }) {
  const { logout } = useAuth()   // ✅ get logout function from context

  return (
    <>
      <header className="header">
        <div className="left">
          <button className="hamburger" onClick={toggleSidebar}>
            <span className="hamburger-icon">☰</span>
          </button>
        </div>

        <div className="right">
          <div className="search-wrap">
            <svg
              className="search-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
            >
              <path
                fill="currentColor"
                d="M10 2a8 8 0 105.293 14.293l4.707 4.707 1.414-1.414-4.707-4.707A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search"
              className="search-input"
              aria-label="Search"
            />
          </div>

          <div className="bell-wrap">
            <svg
              className="bell-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
            >
              <path
                fill="currentColor"
                d="M12 2a7 7 0 00-7 7v5H4v2h16v-2h-1V9a7 7 0 00-7-7zm0 20a3 3 0 01-3-3h6a3 3 0 01-3 3z"
              />
            </svg>
            <span className="badge">3</span>
          </div>

          <div className="avatar">OG</div>

          {/* ✅ Logout button beside OG */}
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <style>
        {`
          .header {
            padding: 24px 30px;
            background-color: #ffffff;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .left {
            display: flex;
            align-items: center;
            gap: 16px;
          }
          .hamburger {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            background-color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
          }
          .right {
            display: flex;
            align-items: center;
            gap: 14px;
          }
          .search-wrap {
            display: flex;
            align-items: center;
            background-color: #f1f5f9;
            border-radius: 8px;
            padding: 6px 10px;
            gap: 8px;
            border: 1px solid #e2e8f0;
          }
          .search-input {
            flex: 1;
            background: transparent;
            border: none;
            outline: none;
          }
          .search-icon {
            color: #94a3b8;
          }
          .bell-wrap {
            width: 36px;
            height: 36px;
            border-radius: 18px;
            border: 1px solid #e2e8f0;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #fff;
            cursor: pointer;
            position: relative;
          }
          .bell-icon {
            color: #334155;
          }
          .badge {
            position: absolute;
            top: -4px;
            right: -4px;
            background-color: #ef4444;
            color: #fff;
            border-radius: 10px;
            padding: 2px 5px;
            font-size: 10px;
          }
          .avatar {
            width: 36px;
            height: 36px;
            border-radius: 18px;
            background-color: #1e293b;
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .logout-btn {
            padding: 8px 14px;
            background-color: #ef4444;
            color: #fff;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
          }
          .logout-btn:hover {
            opacity: 0.9;
          }
        `}
      </style>
    </>
  )
}