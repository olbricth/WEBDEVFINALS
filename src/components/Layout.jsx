import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={styles.container}>
      {sidebarOpen && <Sidebar />}
      <div style={styles.main}>
        <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", minHeight: "100vh", backgroundColor: "#ECE2CB" },
  main: { flex: 1, display: "flex", flexDirection: "column" },
  content: { padding: "32px", flex: 1, overflowY: "auto" },
};