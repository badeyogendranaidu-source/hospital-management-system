"use client";

import { useEffect, useState } from "react";

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  const fetchMedicines = async () => {
    const res = await fetch("http://localhost:5000/api/medicines");
    const data = await res.json();
    setMedicines(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleAddMedicine = async (e: any) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/medicines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, stock, price }),
    });

    const data = await res.json();

    alert("Medicine Added!");

    // refresh list
    fetchMedicines();

    // reset
    setName("");
    setStock("");
    setPrice("");
    setShowForm(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Medicines</h1>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          border: "none",
          borderRadius: 5,
          marginBottom: 20,
        }}
      >
        Add Medicine
      </button>

      {/* Table */}
      {loading ? (
        <p>Loading medicines...</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <thead>
            <tr style={{ background: "#eee" }}>
              <th style={{ padding: 12, border: "1px solid #ddd" }}>ID</th>
              <th style={{ padding: 12, border: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: 12, border: "1px solid #ddd" }}>Stock</th>
              <th style={{ padding: 12, border: "1px solid #ddd" }}>Price</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((m: any) => (
              <tr key={m.id}>
                <td style={{ padding: 12, border: "1px solid #ddd" }}>{m.id}</td>
                <td style={{ padding: 12, border: "1px solid #ddd" }}>{m.name}</td>
                <td style={{ padding: 12, border: "1px solid #ddd" }}>{m.stock}</td>
                <td style={{ padding: 12, border: "1px solid #ddd" }}>{m.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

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
          <div style={{ width: 350, background: "white", padding: 25, borderRadius: 10 }}>
            <h3>Add Medicine</h3>

            <form onSubmit={handleAddMedicine}>
              <label>Name</label>
              <input
                type="text"
                style={{ width: "100%", padding: 8, marginBottom: 10 }}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <label>Stock</label>
              <input
                type="number"
                style={{ width: "100%", padding: 8, marginBottom: 10 }}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />

              <label>Price</label>
              <input
                type="number"
                style={{ width: "100%", padding: 8, marginBottom: 10 }}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: 10,
                  background: "green",
                  color: "white",
                  borderRadius: 5,
                  marginTop: 10,
                }}
              >
                Save
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  width: "100%",
                  padding: 10,
                  background: "gray",
                  color: "white",
                  borderRadius: 5,
                  marginTop: 10,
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
