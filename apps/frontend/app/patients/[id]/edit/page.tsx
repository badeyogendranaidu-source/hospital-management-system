"use client";

import { useEffect, useState } from "react";

export default function EditPatient({ params }: any) {
  const id = params.id;

  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/patients/${id}`)
      .then((res) => res.json())
      .then((data) => setForm(data));
  }, []);

  if (!form) return <p>Loading...</p>;

  const update = async (e: any) => {
    e.preventDefault();

    await fetch(`http://localhost:5000/api/patients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Updated");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Edit Patient</h1>

      <form onSubmit={update}>
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <label>Age</label>
        <input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />

        <label>Gender</label>
        <input value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />

        <label>Disease</label>
        <input value={form.disease} onChange={(e) => setForm({ ...form, disease: e.target.value })} />

        <label>Phone</label>
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />

        <label>Address</label>
        <input value={form.adress} onChange={(e) => setForm({ ...form, adress: e.target.value })} />

        <button style={{ marginTop: 20 }}>Update</button>
      </form>
    </div>
  );
}
