import React, { useState, useEffect } from "react";
import { Edit2, Archive, Search } from "lucide-react"; // swapped Trash2 for Archive icon

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    role: "",
    status: "Active",
  });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const initial = [
      {
        id: 1,
        username: "olbricth",
        email: "olbricth@rizentra.com",
        role: "Administrator",
        status: "Active",
        lastLogin: "2025-12-11",
      },
      {
        id: 2,
        username: "jasmin",
        email: "jasmin@rizentra.com",
        role: "Manager",
        status: "Active",
        lastLogin: "2025-12-10",
      },
    ];
    setUsers(initial);
  }, []);

  const filteredUsers = users.filter(
    user =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleAddUser(e) {
    e.preventDefault();
    const newEntry = {
      ...newUser,
      id: Date.now(),
      lastLogin: new Date().toISOString().split("T")[0],
    };
    setUsers([...users, newEntry]);
    setNewUser({ username: "", email: "", role: "", status: "Active" });
    setShowForm(false);
  }

  // Archive instead of delete
  function handleArchive(id) {
    setUsers(users.map(u => (u.id === id ? { ...u, status: "Archived" } : u)));
  }

  function handleEdit(id) {
    const user = users.find(u => u.id === id);
    setEditingId(id);
    setEditData({ ...user });
  }

  function handleSaveEdit() {
    setUsers(users.map(u => (u.id === editingId ? editData : u)));
    setEditingId(null);
    setEditData({});
  }

  return (
    <div>
      <h1 style={styles.pageTitle}>👥 User Management</h1>

      <div style={styles.card}>
        {/* Header with Add User button */}
        <div style={styles.header}>
          {!showForm ? (
            <button style={styles.buttonPrimary} onClick={() => setShowForm(true)}>
              + Add User
            </button>
          ) : (
            <form onSubmit={handleAddUser} style={styles.form}>
              <input
                placeholder="Username"
                value={newUser.username}
                onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Email"
                value={newUser.email}
                onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                style={styles.input}
              />
              <input
                placeholder="Role"
                value={newUser.role}
                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                style={styles.input}
              />
              <select
                value={newUser.status}
                onChange={e => setNewUser({ ...newUser, status: e.target.value })}
                style={styles.input}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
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
            placeholder="Search by username or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Last Login</th>
              <th style={{ ...styles.th, textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user.id}
                style={{
                  ...styles.tr,
                  backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                }}
              >
                <td style={styles.td}>
                  {editingId === user.id ? (
                    <input
                      value={editData.username}
                      onChange={e => setEditData({ ...editData, username: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    user.username
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === user.id ? (
                    <input
                      value={editData.email}
                      onChange={e => setEditData({ ...editData, email: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    user.email
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === user.id ? (
                    <input
                      value={editData.role}
                      onChange={e => setEditData({ ...editData, role: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    user.role
                  )}
                </td>
                <td style={styles.td}>
                  {editingId === user.id ? (
                    <select
                      value={editData.status}
                      onChange={e => setEditData({ ...editData, status: e.target.value })}
                      style={styles.input}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Archived">Archived</option>
                    </select>
                  ) : (
                    user.status
                  )}
                </td>
                <td style={styles.td}>{user.lastLogin}</td>
                <td style={styles.td}>
                  <div style={styles.actions}>
                    {editingId === user.id ? (
                      <button style={styles.editBtn} onClick={handleSaveEdit}>Save</button>
                    ) : (
                      <button style={styles.editBtn} onClick={() => handleEdit(user.id)} title="Edit user">
                        <Edit2 size={16} />
                      </button>
                    )}
                    <button style={styles.deleteBtn} onClick={() => handleArchive(user.id)} title="Archive user">
                      <Archive size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={styles.footerText}>
          Showing {filteredUsers.length} of {users.length} users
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
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#0f172a",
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
    fontFamily: "Inter, system-ui, sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "24px", // match Dashboard card padding
    boxShadow: "0 8px 24px rgba(2, 6, 23, 0.1)", // match Dashboard shadow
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