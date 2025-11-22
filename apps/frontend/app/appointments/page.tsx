"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function AppointmentsPage() {
  const searchParams = useSearchParams(); // <-- For auto doctorId from URL

  const [appointments, setAppointments] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [doctorId, setDoctorId] = useState("");

  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");

  // Auto-fill Doctor ID from URL
  useEffect(() => {
    const docId = searchParams.get("doctorId");
    if (docId) {
      setDoctorId(docId);  // <-- Auto-fill in form
      setShowForm(true);   // <-- Automatically open the booking popup
    }
  }, [searchParams]);

  // Fetch Queue Appointments
  const fetchQueue = async () => {
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch(
      `http://localhost:5000/api/appointments/queue?date=${today}`
    );
    const data = await res.json();
    setAppointments(data);
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  // Add REAL appointment (token system)
  const handleAddAppointment = async (e: any) => {
    e.preventDefault();

    const payload = {
      patient_name: patientName,
      patient_phone: patientPhone,
      department,
      doctor_id: doctorId,
      scheduled_date: scheduledDate,
      scheduled_time: scheduledTime,
    };

    const res = await fetch("http://localhost:5000/api/appointments/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("APPOINTMENT ADDED:", data);

    alert(`Appointment Booked! Token: ${data.appointment.token}`);

    fetchQueue();
    setShowForm(false);

    // Reset fields
    setPatientName("");
    setPatientPhone("");
    setDepartment("");
    setDoctorId("");
    setScheduledDate("");
    setScheduledTime("");
  };

  // -----------------------------
  // CALL NEXT PATIENT BUTTON
  // -----------------------------
  const callNextPatient = async () => {
    const today = new Date().toISOString().slice(0, 10);

    const res = await fetch("http://localhost:5000/api/appointments/call-next", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ queue_date: today }),
    });

    const data = await res.json();

    alert(data.message);
    fetchQueue();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Appointment Queue System
      </h1>

      {/* Add Appointment Button */}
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
        Add Appointment
      </button>

      {/* CALL NEXT BUTTON */}
      <button
        onClick={callNextPatient}
        style={{
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginLeft: "10px",
          cursor: "pointer",
        }}
      >
        Call Next Patient
      </button>

      {/* Queue Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          borderRadius: "10px",
          overflow: "hidden",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={th}>Token</th>
            <th style={th}>Patient</th>
            <th style={th}>Department</th>
            <th style={th}>Time</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((a: any) => (
            <tr key={a.id}>
              <td style={td}>{a.token}</td>
              <td style={td}>{a.patient_name}</td>
              <td style={td}>{a.department}</td>
              <td style={td}>{a.scheduled_time}</td>
              <td style={td}>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Appointment Popup */}
      {showForm && (
        <div style={overlay}>
          <div style={popup}>
            <h3>Add Appointment</h3>

            <form onSubmit={handleAddAppointment}>
              <label>Patient Name</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                style={input}
              />

              <label>Patient Phone</label>
              <input
                type="text"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                style={input}
              />

              <label>Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                style={input}
              />

              <label>Doctor ID</label>
              <input
                type="text"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                style={input}
              />

              <label>Date</label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                style={input}
              />

              <label>Time</label>
              <input
                type="time"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                style={input}
              />

              <button type="submit" style={saveBtn}>
                Save
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={cancelBtn}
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

/* Styling */
const th = { padding: "12px", border: "1px solid #ddd" };
const td = { padding: "12px", border: "1px solid #ddd" };
const input = {
  width: "100%",
  marginBottom: 10,
  padding: 8,
  borderRadius: 5,
  border: "1px solid #ccc",
};
const saveBtn = {
  width: "100%",
  padding: 10,
  background: "green",
  color: "white",
  border: "none",
  borderRadius: 5,
  cursor: "pointer",
  marginBottom: 10,
};
const cancelBtn = {
  width: "100%",
  padding: 10,
  background: "gray",
  color: "white",
  border: "none",
  borderRadius: 5,
  cursor: "pointer",
};
const overlay = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
const popup = {
  width: "350px",
  background: "white",
  padding: "25px",
  borderRadius: "10px",
};
