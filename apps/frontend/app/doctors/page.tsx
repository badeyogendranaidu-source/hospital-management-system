"use client";

export default function DoctorsHome() {
  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 30, marginBottom: 30 }}>Doctors Module</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: 300 }}>

        <a
          href="/doctors/add"
          style={{
            padding: "15px",
            background: "#4CAF50",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          ➕ Add Doctor
        </a>

        <a
          href="/doctors/list"
          style={{
            padding: "15px",
            background: "#FF9800",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          📋 Doctor List
        </a>

        <a
          href="/doctors/dashboard"
          style={{
            padding: "15px",
            background: "#2196F3",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            textAlign: "center",
            fontSize: "18px",
          }}
        >
          📊 Doctor Dashboard
        </a>

      </div>
    </div>
  );
}
