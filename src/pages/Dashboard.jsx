import React, { useContext } from "react";
import { DataContext } from "../context/DataContext";

export default function Dashboard() {
  const { riceStocks, transactions, users } = useContext(DataContext);

  if (!riceStocks || !transactions || !users) {
    return <div style={{ padding: "40px" }}>Loading dashboard data...</div>;
  }

  return (
    <div style={styles.main}>
      <h2 style={styles.heading}>📊 Dashboard Overview</h2>

      {/* Top Grid: Rice Stock + Transactions */}
      <div style={styles.grid}>
        <section style={styles.card}>
          <h3 style={styles.subheading}>🍚 Rice Stock Overview</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Kg</th>
                <th style={styles.th}>Price</th>
                <th style={styles.th}>Supplier</th>
              </tr>
            </thead>
            <tbody>
              {riceStocks.map((r, i) => (
                <tr key={i}>
                  <td style={styles.td}>{r.name}</td>
                  <td style={styles.td}>{r.kg}</td>
                  <td style={styles.td}>{r.price}</td>
                  <td style={styles.td}>{r.supplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section style={styles.card}>
          <h3 style={styles.subheading}>💰 Recent Transactions</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Rice</th>
                <th style={styles.th}>Qty</th>
                <th style={styles.th}>Total</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i}>
                  <td style={styles.td}>{t.date}</td>
                  <td style={styles.td}>{t.rice}</td>
                  <td style={styles.td}>{t.qty}</td>
                  <td style={styles.td}>{t.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* Bottom: User Management */}
      <section style={styles.card}>
        <h3 style={styles.subheading}>👥 User Management</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Last Login</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i}>
                <td style={styles.td}>{u.username}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>{u.role}</td>
                <td style={styles.td}>{u.status}</td>
                <td style={styles.td}>{u.lastLogin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const styles = {
  main: {
    padding: "24px 40px",
    display: "flex",
    flexDirection: "column",
    gap: "32px",
    backgroundColor: "#ECE2CB",
    minHeight: "100vh",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "700",
    marginTop: "0px",
    marginBottom: "2px", // tightened spacing
    color: "#3B2F0A",
  },
  subheading: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "16px",
    color: "#3B2F0A",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(2, 6, 23, 0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    fontWeight: "600",
    fontSize: "14px",
    backgroundColor: "#F3F4F6",
    borderBottom: "1px solid #E5E7EB",
  },
  td: {
    padding: "12px",
    fontSize: "14px",
    borderBottom: "1px solid #E5E7EB",
    verticalAlign: "middle",
  },
};