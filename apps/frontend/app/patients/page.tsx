"use client";

import { useEffect, useState } from "react";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  // Form state
  const [form, setForm] = useState({
    id: "",
    name: "",
    age: "",
    gender: "",
    disease: "",
    phone: "",
    address: "",
    referral_code: "",   // NEW FIELD (optional input)
  });

  const [error, setError] = useState("");

  // Load all patients
  const loadPatients = async () => {
    const res = await fetch("http://localhost:5000/api/patients");
    const data = await res.json();
    setPatients(data);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  // Reset form
  const resetForm = () => {
    setForm({
      id: "",
      name: "",
      age: "",
      gender: "",
      disease: "",
      phone: "",
      address: "",
      referral_code: "",   // reset
    });
    setError("");
  };

  // -------------------------------
  // ADD PATIENT
  // -------------------------------
  const handleAddPatient = async (e: any) => {
    e.preventDefault();

    const { name, age, gender, disease, phone, address } = form;

    if (!name || !age || !gender || !disease || !phone || !address) {
      setError("All fields are required");
      return;
    }

    const res = await fetch("http://localhost:5000/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const result = await res.json();

    if (!res.ok) {
      setError(result.message);
      return;
    }

    loadPatients();
    setShowAddForm(false);
    resetForm();
  };

  // -------------------------------
  // OPEN EDIT POPUP
  // -------------------------------
  const openEdit = (patient: any) => {
    setForm(patient);
    setShowEditForm(true);
  };

  // -------------------------------
  // UPDATE PATIENT
  // -------------------------------
  const handleUpdatePatient = async (e: any) => {
    e.preventDefault();
    const id = form.id;

    const res = await fetch(`http://localhost:5000/api/patients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      alert("Update failed");
      return;
    }

    alert("Patient Updated");
    loadPatients();
    setShowEditForm(false);
    resetForm();
  };

  // Input style
  const input = {
    width: "100%",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
    border: "1px solid #ccc",
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Patient Portal</h1>

      {/* Add Patient Button */}
      <button
        onClick={() => setShowAddForm(true)}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          borderRadius: 5,
          cursor: "pointer",
          marginBottom: 20,
        }}
      >
        Add New Patient
      </button>

      {/* Patient Table */}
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
          <tr style={{ background: "#f0f0f0" }}>
            <th style={th}>ID</th>
            <th style={th}>Name</th>
            <th style={th}>Age</th>
            <th style={th}>Gender</th>
            <th style={th}>Disease</th>
            <th style={th}>Phone</th>
            <th style={th}>Address</th>
            <th style={th}>Referral Code</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p: any) => (
            <tr key={p.id}>
              <td style={td}>{p.id}</td>
              <td style={td}>{p.name}</td>
              <td style={td}>{p.age}</td>
              <td style={td}>{p.gender}</td>
              <td style={td}>{p.disease}</td>
              <td style={td}>{p.phone}</td>
              <td style={td}>{p.address}</td>
              <td style={td}>{p.referral_code}</td>

              <td style={td}>
                <button
                  onClick={() => openEdit(p)}
                  style={{
                    padding: "6px 12px",
                    background: "orange",
                    border: "none",
                    borderRadius: 5,
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ---------------------------- */}
      {/* ADD PATIENT POPUP */}
      {/* ---------------------------- */}
      {showAddForm && (
        <div style={overlay}>
          <div style={popup}>
            <h3>Add Patient</h3>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleAddPatient}>
              <label>Name</label>
              <input
                style={input}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <label>Age</label>
              <input
                style={input}
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />

              <label>Gender</label>
              <select
                style={input}
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <label>Disease</label>
              <input
                style={input}
                value={form.disease}
                onChange={(e) => setForm({ ...form, disease: e.target.value })}
              />

              <label>Phone</label>
              <input
                style={input}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              <label>Address</label>
              <input
                style={input}
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
              />

              {/* NEW REFERRAL CODE FIELD */}
              <label>Referral Code (Optional)</label>
              <input
                style={input}
                value={form.referral_code}
                onChange={(e) =>
                  setForm({ ...form, referral_code: e.target.value })
                }
              />

              <button type="submit" style={saveBtn}>
                Save
              </button>
              <button
                type="button"
                style={cancelBtn}
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ---------------------------- */}
      {/* EDIT PATIENT POPUP */}
      {/* ---------------------------- */}
      {showEditForm && (
        <div style={overlay}>
          <div style={popup}>
            <h3>Edit Patient</h3>

            <form onSubmit={handleUpdatePatient}>
              <label>Name</label>
              <input
                style={input}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <label>Age</label>
              <input
                style={input}
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />

              <label>Gender</label>
              <select
                style={input}
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <label>Disease</label>
              <input
                style={input}
                value={form.disease}
                onChange={(e) => setForm({ ...form, disease: e.target.value })}
              />

              <label>Phone</label>
              <input
                style={input}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              <label>Address</label>
              <input
                style={input}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              {/* SHOW REFERRAL CODE READ ONLY */}
              <label>Your Referral Code</label>
              <input style={input} value={form.referral_code} readOnly />

              <button type="submit" style={saveBtn}>
                Update
              </button>
              <button
                type="button"
                style={cancelBtn}
                onClick={() => setShowEditForm(false)}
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

/* Table styles */
const th = { padding: 12, border: "1px solid #ddd" };
const td = { padding: 12, border: "1px solid #ddd" };

/* Overlay styles */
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

/* Popup modal */
const popup = {
  width: 350,
  background: "white",
  padding: 25,
  borderRadius: 10,
};

/* Buttons */
const saveBtn = {
  width: "100%",
  padding: 10,
  background: "green",
  color: "white",
  borderRadius: 5,
  marginBottom: 10,
};

const cancelBtn = {
  width: "100%",
  padding: 10,
  background: "gray",
  color: "white",
  borderRadius: 5,
};
