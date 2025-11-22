"use client";

import { useEffect, useState } from "react";

export default function DoctorDashboard() {
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [queue, setQueue] = useState([]);
  const [notes, setNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const doctorId = 1; // TODO: Replace with logged-in doctor ID later

  // ---------------------------
  // FETCH TODAY'S APPOINTMENTS
  // ---------------------------
  const fetchTodayAppointments = async () => {
    const res = await fetch(
      `http://localhost:5000/api/doctors/appointments/today/${doctorId}`
    );
    const data = await res.json();
    setTodayAppointments(data);
  };

  // ---------------------------
  // FETCH DOCTOR QUEUE
  // ---------------------------
  const fetchQueue = async () => {
    const res = await fetch(
      `http://localhost:5000/api/doctors/queue/${doctorId}`
    );
    const data = await res.json();
    setQueue(data);
  };

  useEffect(() => {
    fetchTodayAppointments();
    fetchQueue();
  }, []);

  // ---------------------------
  // SAVE CONSULTATION
  // ---------------------------
  const saveConsultation = async () => {
    if (!selectedAppointment) return alert("No appointment selected!");

    const payload = {
      appointment_id: selectedAppointment.id,
      doctor_id: doctorId,
      patient_id: selectedAppointment.patient_id,
      notes,
      diagnosis,
    };

    const res = await fetch(
      "http://localhost:5000/api/doctors/add-consultation",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();
    alert(data.message);

    // Reset
    setNotes("");
    setDiagnosis("");
    setSelectedAppointment(null);

    fetchTodayAppointments();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Doctor Dashboard</h1>

      {/* --------------------- */}
      {/* TODAY'S APPOINTMENTS  */}
      {/* --------------------- */}
      <h2 style={{ fontSize: 24, marginBottom: 10 }}>Today's Appointments</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Token</th>
            <th style={th}>Patient</th>
            <th style={th}>Time</th>
            <th style={th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {todayAppointments.map((appt: any) => (
            <tr key={appt.id}>
              <td style={td}>{appt.token}</td>
              <td style={td}>{appt.patient_name}</td>
              <td style={td}>{appt.scheduled_time}</td>
              <td style={td}>
                <button
                  onClick={() => setSelectedAppointment(appt)}
                  style={actionBtn}
                >
                  Start Consultation
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --------------------- */}
      {/* CONSULTATION POPUP    */}
      {/* --------------------- */}
      {selectedAppointment && (
        <div style={overlay}>
          <div style={popup}>
            <h3 style={{ marginBottom: 10 }}>
              Consulting: {selectedAppointment.patient_name}
            </h3>

            <textarea
              placeholder="Enter Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={textarea}
            />

            <textarea
              placeholder="Diagnosis"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              style={textarea}
            />

            <button onClick={saveConsultation} style={saveBtn}>
              Save Consultation
            </button>

            <button
              onClick={() => setSelectedAppointment(null)}
              style={cancelBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* --------------------- */}
      {/* QUEUE SECTION         */}
      {/* --------------------- */}
      <h2 style={{ fontSize: 24, marginTop: 40 }}>Patient Queue</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Token</th>
            <th style={th}>Patient</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {queue.map((q: any) => (
            <tr key={q.id}>
              <td style={td}>{q.token}</td>
              <td style={td}>{q.patient_name}</td>
              <td style={td}>{q.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------------------
   STYLES
----------------------------*/

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  background: "white",
  borderRadius: "10px",
  overflow: "hidden",
  marginBottom: "30px",
};

const th = { padding: 12, border: "1px solid #ddd" };
const td = { padding: 12, border: "1px solid #ddd" };

const actionBtn = {
  padding: "8px 12px",
  background: "blue",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const textarea = {
  width: "100%",
  height: "80px",
  marginBottom: "12px",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const saveBtn = {
  width: "100%",
  padding: "10px",
  background: "green",
  color: "white",
  border: "none",
  borderRadius: "5px",
  marginBottom: "10px",
};

const cancelBtn = {
  width: "100%",
  padding: "10px",
  background: "gray",
  color: "white",
  border: "none",
  borderRadius: "5px",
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
  width: "400px",
  background: "white",
  padding: "20px",
  borderRadius: "10px",
};
