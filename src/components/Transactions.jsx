import React, { useState } from "react";
import { Edit2, Archive, Search } from "lucide-react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([
    { id: 1, date: "2025-12-10", rice: "Dinorado", qty: 50, total: 2500, status: "Active" },
    { id: 2, date: "2025-12-09", rice: "Jasmine", qty: 30, total: 1800, status: "Active" },
  ]);
  const [form, setForm] = useState({ date: "", rice: "", qty: "", total: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const filtered = transactions.filter(
    t =>
      t.status === "Active" &&
      (t.rice.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.date.includes(searchTerm))
  );

  function handleSubmit(e) {
    e.preventDefault();
    const newEntry = {
      ...form,
      id: Date.now(),
      status: "Active",
    };
    setTransactions([...transactions, newEntry]);
    setForm({ date: "", rice: "", qty: "", total: "" });
    setShowForm(false);
  }

  function handleEdit(id) {
    const tx = transactions.find(t => t.id === id);
    setEditingId(id);
    setEditData({ ...tx });
  }

  function handleSaveEdit() {
    setTransactions(transactions.map(t => (t.id === editingId ? editData : t)));
    setEditingId(null);
    setEditData({});
  }

  function handleArchive(id) {
    setTransactions(transactions.map(t => (t.id === id ? { ...t, status: "Archived" } : t)));
  }

  return (
    <div>
      <h1 style={styles.pageTitle}>💰 Recent Transactions</h1>

      <div style={styles.card}>
        {/* Header with Add Transaction button */}
        <div style={styles.header}>
          {!showForm ? (
            <button style={styles.buttonPrimary} onClick={() => setShowForm(true)}>
              + Add Transaction
            </button>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <input
                placeholder="Date (yyyy-mm-dd)"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Rice Name"
                value={form.rice}
                onChange={e => setForm({ ...form, rice: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Quantity (kg)"
                type="number"
                value={form.qty}
                onChange={e => setForm({ ...form, qty: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Total (₱)"
                type="number"
                value={form.total}
                onChange={e => setForm({ ...form, total: e.target.value })}
                style={styles.input}
              />
              <button type="submit" style={styles.buttonPrimary}>Save</button>
              <button type="button" onClick={() => setShowForm(false)} style={styles.cancelBtn}>Cancel</button>
            </form>
          )}
        </div>

        {/* Search Bar */}
        <div style={styles.searchBox}>
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search by rice or date..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Rice</th>
              <th style={styles.th}>Quantity (kg)</th>
              <th style={styles.th}>Total (₱)</th>
              <th style={{ ...styles.th, textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={t.id}
                style={{
                  ...styles.tr,
                  backgroundColor: i % 2 === 0 ? "#ffffff" : "#f8fafc",
                }}
              >
                <td style={styles.td}>
                  {editingId === t.id ? (
                    <input
                      value={editData.date}
                      onChange={e => setEditData({ ...editData, date: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    t.date
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === t.id ? (
                    <input
                      value={editData.rice}
                      onChange={e => setEditData({ ...editData, rice: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    t.rice
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === t.id ? (
                    <input
                      value={editData.qty}
                      onChange={e => setEditData({ ...editData, qty: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    t.qty
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === t.id ? (
                    <input
                      value={editData.total}
                      onChange={e => setEditData({ ...editData, total: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    t.total
                  )}
                </td>
                <td style={styles.td}>
                  <div style={styles.actions}>
                    {editingId === t.id ? (
                      <button style={styles.editBtn} onClick={handleSaveEdit}>Save</button>
                    ) : (
                      <button style={styles.editBtn} onClick={() => handleEdit(t.id)}>
                        <Edit2 size={16} />
                      </button>
                    )}
                    <button style={styles.deleteBtn} onClick={() => handleArchive(t.id)}>
                      <Archive size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={styles.footerText}>
          Showing {filtered.length} of {transactions.length} transactions
        </p>
      </div>
    </div>
  );
}
const styles = {
  pageTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#3B2F0A", // match Dashboard heading color
    marginBottom: "20px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    minWidth: "120px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  buttonPrimary: {
    padding: "10px 16px",
    backgroundColor: "#166534",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  cancelBtn: {
    padding: "10px 16px",
    backgroundColor: "#e2e8f0",
    color: "#334155",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  form: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(2, 6, 23, 0.1)",
    marginBottom: "20px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#f8fafc",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "8px 12px",
    marginBottom: "16px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "14px",
    color: "#0f172a",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "12px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#F3F4F6", // match Dashboard table header
    color: "#0f172a",
    fontWeight: "600",
    fontSize: "14px",
    borderBottom: "1px solid #E5E7EB",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  tr: {
    borderBottom: "1px solid #E5E7EB",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  td: {
    padding: "12px",
    fontSize: "14px",
    color: "#334155",
    borderBottom: "1px solid #E5E7EB",
    verticalAlign: "middle",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  actions: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  editBtn: {
    background: "#dbeafe",
    border: "none",
    borderRadius: "6px",
    padding: "6px",
    cursor: "pointer",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  deleteBtn: {
    background: "#fee2e2",
    border: "none",
    borderRadius: "6px",
    padding: "6px",
    cursor: "pointer",
    fontFamily: "Inter, system-ui, sans-serif",
  },
  footerText: {
    fontSize: "13px",
    color: "#64748b",
    marginTop: "8px",
    textAlign: "right",
    fontFamily: "Inter, system-ui, sans-serif",
  },
};