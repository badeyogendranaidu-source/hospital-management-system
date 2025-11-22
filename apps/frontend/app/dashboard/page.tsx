"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/dashboard");
      const data = await res.json();
      setDashboardData(data);
    } catch (err) {
      console.error("Error loading dashboard:", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <p style={{ padding: 30 }}>Loading Dashboard...</p>;
  if (!dashboardData) return <p style={{ padding: 30 }}>Failed to load data</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Dashboard Overview
      </h1>

      {/* Overview Cards */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
        <div style={cardStyle}>Total Patients <br /> <b>{dashboardData.totalPatients}</b></div>
        <div style={cardStyle}>Total Doctors  <br /> <b>{dashboardData.totalDoctors}</b></div>
        <div style={cardStyle}>Total Rooms    <br /> <b>{dashboardData.totalRooms}</b></div>
        <div style={cardStyle}>Total Medicines<br /> <b>{dashboardData.totalMedicines}</b></div>
        <div style={cardStyle}>Total Staff<br /> <b>{dashboardData.totalStaff}</b></div>
        <div style={cardStyle}>Total Appointments<br /> <b>{dashboardData.totalAppointments}</b></div>
      </div>

      {/* Recent Patients */}
      <h2 style={{ marginTop: "30px" }}>Recent Patients</h2>
      {createTable(
        ["ID", "Name", "Age", "Disease"],
        dashboardData.recentPatients.map((p: any) => [
          p.id,
          p.name,
          p.age,
          p.disease,
        ])
      )}

      {/* Recent Appointments */}
      <h2 style={{ marginTop: "30px" }}>Recent Appointments</h2>
      {createTable(
        ["ID", "Patient", "Doctor", "Date"],
        dashboardData.recentAppointments.map((a: any) => [
          a.id,
          a.patient,
          a.doctor,
          a.date,
        ])
      )}

      {/* Recent Bills */}
      <h2 style={{ marginTop: "30px" }}>Recent Bills</h2>
      {createTable(
        ["ID", "Patient", "Total", "Created At"],
        dashboardData.recentBills.map((b: any) => [
          b.id,
          b.patientName,
          "₹" + b.total,
          b.createdAt,
        ])
      )}
    </div>
  );
}

/* ---------------------- Reusable Table Component ---------------------- */
const createTable = (headers: string[], rows: any[]) => (
  <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", marginTop: 10 }}>
    <thead>
      <tr style={{ background: "#f0f0f0" }}>
        {headers.map((h) => (
          <th key={h} style={thStyle}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, index) => (
        <tr key={index}>
          {row.map((cell: any, i: number) => (
            <td key={i} style={tdStyle}>{cell}</td>
          ))}
        </tr>
      ))}
      {rows.length === 0 && (
        <tr>
          <td colSpan={headers.length} style={{ padding: 10, textAlign: "center" }}>
            No data found.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

/* ---------------- CSS Styles ---------------- */
const cardStyle: any = {
  padding: "20px",
  width: "180px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
  fontSize: "18px",
};

const thStyle = {
  padding: 10,
  border: "1px solid #ddd",
  fontWeight: "bold",
};

const tdStyle = {
  padding: 10,
  border: "1px solid #ddd",
};
