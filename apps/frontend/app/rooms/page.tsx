"use client";

import { useEffect, useState } from "react";

type Room = {
  id: number;
  name: string;
  type: string;
  status: string;
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("available");

  // 1. fetch rooms from backend
  const fetchRooms = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/rooms");
      if (!res.ok) throw new Error("Failed to fetch rooms");
      const data = await res.json();
      setRooms(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // 2. add room handler
  const handleAddRoom = async (e: any) => {
    e.preventDefault();
    setError("");
    if (!name || !type || !status) {
      setError("All fields required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, status }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to add room");
      }

      const body = await res.json();
      // Update local UI immediately
      setRooms((prev) => [...prev, body.room]);
      // reset form
      setName("");
      setType("");
      setStatus("available");
      setShowForm(false);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>Rooms</h1>

      <button
        onClick={() => setShowForm(true)}
        style={{
          marginBottom: 12,
          padding: "8px 14px",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Add New Room
      </button>

      {loading ? (
        <p>Loading rooms...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f3f3f3" }}>
              <th style={{ padding: 10, border: "1px solid #eee" }}>ID</th>
              <th style={{ padding: 10, border: "1px solid #eee" }}>Name</th>
              <th style={{ padding: 10, border: "1px solid #eee" }}>Type</th>
              <th style={{ padding: 10, border: "1px solid #eee" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.id}>
                <td style={{ padding: 10, border: "1px solid #eee" }}>{r.id}</td>
                <td style={{ padding: 10, border: "1px solid #eee" }}>{r.name}</td>
                <td style={{ padding: 10, border: "1px solid #eee" }}>{r.type}</td>
                <td style={{ padding: 10, border: "1px solid #eee" }}>{r.status}</td>
              </tr>
            ))}
            {rooms.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: 10, textAlign: "center" }}>
                  No rooms found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Add Room Modal */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div style={{ width: 360, background: "#fff", padding: 20, borderRadius: 8 }}>
            <h3 style={{ marginTop: 0 }}>Add New Room</h3>
            <form onSubmit={handleAddRoom}>
              <label>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />

              <label>Type</label>
              <input value={type} onChange={(e) => setType(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} placeholder="Single / Double / Suite" />

              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 12 }}>
                <option value="available">available</option>
                <option value="occupied">occupied</option>
                <option value="maintenance">maintenance</option>
              </select>

              <div style={{ display: "flex", gap: 8 }}>
                <button type="submit" style={{ flex: 1, padding: 8, background: "green", color: "#fff", border: "none", borderRadius: 6 }}>
                  Save
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={{ flex: 1, padding: 8, background: "#ccc", border: "none", borderRadius: 6 }}>
                  Cancel
                </button>
              </div>
              {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
