"use client";

import { useEffect, useState } from "react";

export default function StaffPage() {
  const [staff, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");

  // Fetch staff from backend
  const fetchStaff = async () => {
    const res = await fetch("http://localhost:5000/api/staff");
    const data = await res.json();
    setStaff(data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // Add new staff
  const handleAddStaff = async (e: any) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, role, phone }),
    });

    const data = await res.json();

    // Refresh staff list
    fetchStaff();

    // Reset form
    setName("");
    setRole("");
    setPhone("");
    setShowForm(false);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Staff Management</h1>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Add New Staff
      </button>

      {/* Staff Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Role</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Phone</th>
          </tr>
        </thead>

        <tbody>
          {staff.map((s: any) => (
            <tr key={s.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{s.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{s.name}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{s.role}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{s.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Popup Form */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "350px",
              background: "white",
              padding: "25px",
              borderRadius: "10px",
            }}
          >
            <h3>Add Staff Member</h3>

            <form onSubmit={handleAddStaff}>
              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: "100%",
                  marginBottom: 10,
                  padding: 8,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />

              <label>Role</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{
                  width: "100%",
                  marginBottom: 10,
                  padding: 8,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />

              <label>Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  width: "100%",
                  marginBottom: 20,
                  padding: 8,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: 10,
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                  marginBottom: 10,
                }}
              >
                Save
              </button>

              <button
                onClick={() => setShowForm(false)}
                type="button"
                style={{
                  width: "100%",
                  padding: 10,
                  background: "gray",
                  color: "white",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
