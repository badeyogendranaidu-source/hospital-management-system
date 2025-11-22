"use client";

import { useEffect, useState } from "react";

export default function PharmacyPage() {
  const [medicines, setMedicines] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  // Fetch medicines from backend
  const fetchMedicines = async () => {
    const res = await fetch("http://localhost:5000/api/medicines");
    const data = await res.json();
    setMedicines(data);
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  // Add new medicine
  const handleAddMedicine = async (e: any) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/medicines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, stock, price }),
    });

    const data = await res.json();

    // Refresh list
    fetchMedicines();

    // Reset form
    setName("");
    setStock("");
    setPrice("");
    setShowForm(false);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Pharmacy</h1>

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
        Add Medicine
      </button>

      {/* Medicines Table */}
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
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Stock</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Price</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((m: any) => (
            <tr key={m.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.id}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.name}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>{m.stock}</td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>₹{m.price}</td>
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
            <h3>Add Medicine</h3>

            <form onSubmit={handleAddMedicine}>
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

              <label>Stock</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                style={{
                  width: "100%",
                  marginBottom: 10,
                  padding: 8,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />

              <label>Price</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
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
