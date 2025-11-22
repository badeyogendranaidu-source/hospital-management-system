"use client";

import { useEffect, useState } from "react";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  const [error, setError] = useState("");

  // Fetch reviews
  const loadReviews = async () => {
    const res = await fetch("http://localhost:5000/api/reviews");
    const data = await res.json();
    setReviews(data);
  };

  useEffect(() => {
    loadReviews();
  }, []);

  // Add review
  const handleAddReview = async (e: any) => {
    e.preventDefault();

    if (!patientName || !rating || !comment) {
      setError("All fields required");
      return;
    }

    const payload = { patientName, rating, comment };

    const res = await fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message);
      return;
    }

    // refresh table
    loadReviews();
    setShowForm(false);

    // reset fields
    setPatientName("");
    setRating("");
    setComment("");
    setError("");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Reviews & Ratings</h1>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(true)}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          borderRadius: 5,
          marginBottom: 20,
        }}
      >
        Add Review
      </button>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={th}>ID</th>
            <th style={th}>Patient</th>
            <th style={th}>Rating</th>
            <th style={th}>Comment</th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((r: any) => (
            <tr key={r.id}>
              <td style={td}>{r.id}</td>
              <td style={td}>{r.patientName}</td>
              <td style={td}>{r.rating}</td>
              <td style={td}>{r.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Review Popup */}
      {showForm && (
        <div style={overlay}>
          <div style={popup}>
            <h3>Add Review</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleAddReview}>
              <label>Patient Name</label>
              <input
                style={input}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />

              <label>Rating (1–5)</label>
              <input
                type="number"
                min="1"
                max="5"
                style={input}
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />

              <label>Comment</label>
              <textarea
                style={input}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button type="submit" style={saveBtn}>Save</button>
              <button
                type="button"
                style={cancelBtn}
                onClick={() => setShowForm(false)}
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

/* Styles */
const th = { padding: 12, border: "1px solid #ddd" };
const td = { padding: 12, border: "1px solid #ddd" };
const input = {
  width: "100%",
  padding: 8,
  marginBottom: 10,
  borderRadius: 5,
  border: "1px solid #ccc",
};
const saveBtn = {
  width: "100%",
  padding: 10,
  background: "green",
  borderRadius: 5,
  color: "white",
  marginBottom: 10,
};
const cancelBtn = {
  width: "100%",
  padding: 10,
  background: "gray",
  borderRadius: 5,
  color: "white",
};
const overlay = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "rgba(0,0,0,0.4)",
};
const popup = {
  width: 350,
  padding: 20,
  background: "white",
  borderRadius: 10,
};
