"use client";

import { useEffect, useState } from "react";

type LabTest = {
  id: number;
  testName: string;
  patientName: string;
  status: string;
  date: string;
};

export default function LabsPage() {
  const [tests, setTests] = useState<LabTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [testName, setTestName] = useState("");
  const [patientName, setPatientName] = useState("");
  const [status, setStatus] = useState("pending");

  // Fetch lab tests
  const fetchTests = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/labs");
      const data = await res.json();
      setTests(data);
    } catch {
      setError("Failed to load lab tests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  // Add new test
  const handleAddTest = async (e: any) => {
    e.preventDefault();

    if (!testName || !patientName || !status) {
      setError("All fields required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/labs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testName, patientName, status }),
      });

      const body = await res.json();

      setTests((prev) => [...prev, body.test]);

      // Clear form
      setTestName("");
      setPatientName("");
      setStatus("pending");
      setShowForm(false);
    } catch {
      setError("Failed to add test");
    }
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Laboratory Tests</h1>

      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: "10px 16px",
          background: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: 6,
          marginBottom: 20,
        }}
      >
        Add New Lab Test
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
          <thead>
            <tr style={{ background: "#f3f3f3" }}>
              <th style={{ padding: 10, border: "1px solid #ddd" }}>ID</th>
              <th style={{ padding: 10, border: "1px solid #ddd" }}>Test Name</th>
              <th style={{ padding: 10, border: "1px solid #ddd" }}>Patient</th>
              <th style={{ padding: 10, border: "1px solid #ddd" }}>Status</th>
              <th style={{ padding: 10, border: "1px solid #ddd" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {tests.map((t) => (
              <tr key={t.id}>
                <td style={{ padding: 10, border: "1px solid #ddd" }}>{t.id}</td>
                <td style={{ padding: 10, border: "1px solid #ddd" }}>{t.testName}</td>
                <td style={{ padding: 10, border: "1px solid #ddd" }}>{t.patientName}</td>
                <td style={{ padding: 10, border: "1px solid #ddd" }}>{t.status}</td>
                <td style={{ padding: 10, border: "1px solid #ddd" }}>
                  {new Date(t.date).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Add Test Modal */}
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
          <div style={{ width: 360, background: "white", padding: 20, borderRadius: 10 }}>
            <h3>Add Laboratory Test</h3>

            <form onSubmit={handleAddTest}>
              <label>Test Name</label>
              <input
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
                style={{ width: "100%", padding: 8, marginBottom: 10 }}
              />

              <label>Patient Name</label>
              <input
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                style={{ width: "100%", padding: 8, marginBottom: 10 }}
              />

              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={{ width: "100%", padding: 8, marginBottom: 15 }}
              >
                <option value="pending">pending</option>
                <option value="processing">processing</option>
                <option value="completed">completed</option>
              </select>

              <button
                type="submit"
                style={{
                  padding: 10,
                  width: "100%",
                  background: "green",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
                  marginBottom: 10,
                }}
              >
                Save
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  padding: 10,
                  width: "100%",
                  background: "gray",
                  color: "white",
                  border: "none",
                  borderRadius: 6,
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
