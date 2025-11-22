"use client";

import { useEffect, useState } from "react";

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPayments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/payments/history");
      const data = await res.json();
      setPayments(data);
    } catch (err) {
      console.log("Error loading history:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  if (loading) return <p className="p-6 text-lg">Loading payment history...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Payment History
      </h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0", textAlign: "left" }}>
            <th style={th}>#</th>
            <th style={th}>Payment ID</th>
            <th style={th}>Amount</th>
            <th style={th}>Patient</th>
            <th style={th}>Status</th>
            <th style={th}>Created</th>
            <th style={th}>Paid At</th>
          </tr>
        </thead>

        <tbody>
          {payments.length === 0 && (
            <tr>
              <td colSpan={7} style={{ padding: 20, textAlign: "center" }}>
                No payments found
              </td>
            </tr>
          )}

          {payments.map((p, index) => (
            <tr key={p.id}>
              <td style={td}>{index + 1}</td>
              <td style={td}>{p.payment_id}</td>
              <td style={td}>₹{p.amount}</td>
              <td style={td}>{p.patient_name || "-"}</td>
              <td style={td}>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: p.status === "paid" ? "#d4ffd4" : "#ffe4e4",
                    color: p.status === "paid" ? "green" : "red",
                  }}
                >
                  {p.status}
                </span>
              </td>
              <td style={td}>{p.created_at?.slice(0, 19).replace("T", " ")}</td>
              <td style={td}>
                {p.paid_at
                  ? p.paid_at.slice(0, 19).replace("T", " ")
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = {
  padding: "12px",
  border: "1px solid #ddd",
  fontWeight: "bold",
  fontSize: "14px",
};

const td = {
  padding: "10px",
  border: "1px solid #ddd",
  fontSize: "14px",
};
