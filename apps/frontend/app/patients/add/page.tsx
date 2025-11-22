"use client";

import { useState } from "react";

export default function AddPatient() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [disease, setDisease] = useState("");
  const [phone, setPhone] = useState("");
  const [adress, setAdress] = useState("");
  const [msg, setMsg] = useState("");

  const savePatient = async (e: any) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, gender, disease, phone, adress }),
    });

    const data = await res.json();
    setMsg(data.message);
  };

  return (
    <div style={{ padding: 40, maxWidth: 400 }}>
      <h1>Add Patient</h1>
      {msg && <p style={{ color: "green" }}>{msg}</p>}

      <form onSubmit={savePatient}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Age</label>
        <input value={age} type="number" onChange={(e) => setAge(e.target.value)} />

        <label>Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">Select</option>
          <option>male</option><option>female</option><option>other</option>
        </select>

        <label>Disease</label>
        <input value={disease} onChange={(e) => setDisease(e.target.value)} />

        <label>Phone</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label>Address</label>
        <input value={adress} onChange={(e) => setAdress(e.target.value)} />

        <button style={{ marginTop: 20 }}>Save</button>
      </form>
    </div>
  );
}
