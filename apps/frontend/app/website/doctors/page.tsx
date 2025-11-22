"use client";

import { useState } from "react";

export default function WhiteLabelDoctorsPage() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Ramesh",
      specialization: "Cardiologist",
      experience: "10 years",
      image: "https://via.placeholder.com/120",
    },
    {
      id: 2,
      name: "Dr. Priya",
      specialization: "Dentist",
      experience: "6 years",
      image: "https://via.placeholder.com/120",
    },
  ];

  const [showForm, setShowForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);

  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBookClick = (doctor: any) => {
    setSelectedDoctor(doctor);
    setShowForm(true);
  };

  // ================= BOOK APPOINTMENT =================
  const submitAppointment = async (e: any) => {
    e.preventDefault();

    const payload = {
      patient_id: null,
      patient_name: patientName,
      patient_phone: patientPhone,

      doctor_id: selectedDoctor.id,
      department: selectedDoctor.specialization,

      scheduled_date: date,
      scheduled_time: time,

      status: "booked",
      source: "online",
    };

    const res = await fetch("http://localhost:5000/api/appointments/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Failed to book appointment");
      return;
    }

    alert(`Appointment booked! Token: ${data.appointment.token}`);

    // reset form
    setShowForm(false);
    setPatientName("");
    setPatientPhone("");
    setDate("");
    setTime("");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30, fontSize: 32 }}>
        Our Doctors
      </h1>

      {/* DOCTOR CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {doctors.map((doc) => (
          <div
            key={doc.id}
            style={{
              background: "white",
              padding: 20,
              borderRadius: 10,
              textAlign: "center",
              boxShadow: "0px 3px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={doc.image}
              alt="doctor"
              style={{ width: 120, height: 120, borderRadius: "50%" }}
            />

            <h2 style={{ marginTop: 15 }}>{doc.name}</h2>
            <p style={{ margin: 0, color: "gray" }}>{doc.specialization}</p>
            <p style={{ margin: "5px 0" }}>
              Experience: <b>{doc.experience}</b>
            </p>

            <button
              onClick={() => handleBookClick(doc)}
              style={{
                padding: "10px 20px",
                background: "blue",
                borderRadius: 5,
                color: "white",
                marginTop: 10,
                cursor: "pointer",
                border: "none",
              }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* ===================== POPUP FORM ===================== */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 350,
              background: "white",
              padding: 20,
              borderRadius: 10,
            }}
          >
            <h2 style={{ marginBottom: 10 }}>
              Book with {selectedDoctor.name}
            </h2>

            <form onSubmit={submitAppointment}>
              <label>Patient Name</label>
              <input
                style={input}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
              />

              <label>Phone</label>
              <input
                style={input}
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                required
              />

              <label>Date</label>
              <input
                type="date"
                style={input}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <label>Time</label>
              <input
                type="time"
                style={input}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />

              <button type="submit" style={submitBtn}>
                Confirm Appointment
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

const input = {
  width: "100%",
  padding: 8,
  borderRadius: 5,
  border: "1px solid #ccc",
  marginBottom: 12,
};

const submitBtn = {
  width: "100%",
  padding: 10,
  background: "green",
  color: "white",
  border: "none",
  borderRadius: 5,
  marginBottom: 10,
  cursor: "pointer",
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
