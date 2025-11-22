"use client";

import { useEffect, useState } from "react";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [error, setError] = useState("");

  // Fetch doctors from backend
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/doctors");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Add new doctor
  const handleAddDoctor = async (e: any) => {
    e.preventDefault();
    setError("");

    if (!name || !specialization) {
      setError("All fields required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, specialization }),
      });

      if (!res.ok) {
        const err = await res.json();
        setError(err.message || "Failed to add doctor");
        return;
      }

      const data = await res.json();

      // Update list
      setDoctors((prev) => [...prev, data.doctor]);

      // Reset form
      setName("");
      setSpecialization("");
      setShowForm(false);

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Doctors</h1>

      <button
        onClick={() => setShowForm(true)}
        style={{
          marginBottom: 20,
          padding: "10px 20px",
          background: "blue",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Add Doctor
      </button>

      {/* Doctors Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: 10, border: "1px solid #ddd" }}>Specialization</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((d: any) => (
            <tr key={d.id}>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>{d.id}</td>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>{d.name}</td>
              <td style={{ padding: 10, border: "1px solid #ddd" }}>{d.specialization}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Doctor Modal */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 350,
              background: "#fff",
              padding: 20,
              borderRadius: 10,
            }}
          >
            <h3>Add Doctor</h3>

            <form onSubmit={handleAddDoctor}>
              {error && (
                <p style={{ color: "red", marginBottom: 10 }}>{error}</p>
              )}

              <label>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: "100%",
                  padding: 8,
                  marginBottom: 10,
                  borderRadius: 5,
                  border: "1px solid #ccc",
                }}
              />

              <label>Specialization</label>
              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                style={{
                  width: "100%",
                  padding: 8,
                  marginBottom: 20,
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
                  color: "#fff",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                  marginBottom: 10,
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
                  color: "#fff",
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
