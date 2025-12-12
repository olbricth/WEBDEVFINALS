import React, { useState } from "react";
import { Edit2, Archive, Search } from "lucide-react";

export default function RiceStock() {
  const [stocks, setStocks] = useState([
    { id: 1, name: "Dinorado", kg: 500, price: 50, supplier: "Supplier A", status: "Active" },
    { id: 2, name: "Jasmine", kg: 300, price: 60, supplier: "Supplier B", status: "Active" },
  ]);
  const [form, setForm] = useState({ name: "", kg: "", price: "", supplier: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const filtered = stocks.filter(
    s =>
      s.status === "Active" &&
      (s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.supplier.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  function handleSubmit(e) {
    e.preventDefault();
    const newEntry = {
      ...form,
      id: Date.now(),
      status: "Active",
    };
    setStocks([...stocks, newEntry]);
    setForm({ name: "", kg: "", price: "", supplier: "" });
    setShowForm(false);
  }

  function handleEdit(id) {
    const stock = stocks.find(s => s.id === id);
    setEditingId(id);
    setEditData({ ...stock });
  }

  function handleSaveEdit() {
    setStocks(stocks.map(s => (s.id === editingId ? editData : s)));
    setEditingId(null);
    setEditData({});
  }

  function handleArchive(id) {
    setStocks(stocks.map(s => (s.id === id ? { ...s, status: "Archived" } : s)));
  }

  return (
    <div>
      <h1 style={styles.pageTitle}>🍚 Rice Stock Overview</h1>

      <div style={styles.card}>
        {/* Header with Add Rice button */}
        <div style={styles.header}>
          {!showForm ? (
            <button style={styles.buttonPrimary} onClick={() => setShowForm(true)}>
              + Add Rice
            </button>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <input
                placeholder="Rice Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Kilograms"
                type="number"
                value={form.kg}
                onChange={e => setForm({ ...form, kg: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Price per kilo"
                type="number"
                value={form.price}
                onChange={e => setForm({ ...form, price: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Supplier Name"
                value={form.supplier}
                onChange={e => setForm({ ...form, supplier: e.target.value })}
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
            placeholder="Search by rice or supplier..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Kg</th>
              <th style={styles.th}>Price/₱</th>
              <th style={styles.th}>Supplier</th>
              <th style={{ ...styles.th, textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr
                key={r.id}
                style={{
                  ...styles.tr,
                  backgroundColor: i % 2 === 0 ? "#ffffff" : "#f8fafc",
                }}
              >
                <td style={styles.td}>
                  {editingId === r.id ? (
                    <input
                      value={editData.name}
                      onChange={e => setEditData({ ...editData, name: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    r.name
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === r.id ? (
                    <input
                      type="number"
                      value={editData.kg}
                      onChange={e => setEditData({ ...editData, kg: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    r.kg
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === r.id ? (
                    <input
                      type="number"
                      value={editData.price}
                      onChange={e => setEditData({ ...editData, price: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    r.price
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === r.id ? (
                    <input
                      value={editData.supplier}
                      onChange={e => setEditData({ ...editData, supplier: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    r.supplier
                  )}
                </td>
                <td style={styles.td}>
                  <div style={styles.actions}>
                    {editingId === r.id ? (
                      <button style={styles.editBtn} onClick={handleSaveEdit}>Save</button>
                    ) : (
                      <button style={styles.editBtn} onClick={() => handleEdit(r.id)}>
                        <Edit2 size={16} />
                      </button>
                    )}
                    <button style={styles.deleteBtn} onClick={() => handleArchive(r.id)}>
                      <Archive size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={styles.footerText}>
          Showing {filtered.length} of {stocks.length} rice stocks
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