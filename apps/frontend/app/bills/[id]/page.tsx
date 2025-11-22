"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BillDetailsPage() {
  const params = useParams();
  const billId = params.id;

  const [bill, setBill] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/bills/${billId}`)
      .then((res) => res.json())
      .then((data) => setBill(data))
      .catch((err) => console.error(err));
  }, [billId]);

  if (!bill) return <p style={{ padding: 40 }}>Loading...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Bill Details</h1>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 10,
          marginBottom: 20,
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Patient Name: {bill.patientName}</h3>
        <p>Date: {new Date(bill.createdAt).toLocaleString()}</p>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 20,
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ padding: 12, border: "1px solid #ddd" }}>Description</th>
            <th style={{ padding: 12, border: "1px solid #ddd" }}>Quantity</th>
            <th style={{ padding: 12, border: "1px solid #ddd" }}>Price</th>
          </tr>
        </thead>

        <tbody>
          {bill.items.map((item: any, i: number) => (
            <tr key={i}>
              <td style={{ padding: 12, border: "1px solid #ddd" }}>{item.desc}</td>
              <td style={{ padding: 12, border: "1px solid #ddd" }}>{item.qty}</td>
              <td style={{ padding: 12, border: "1px solid #ddd" }}>₹{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Total: ₹{bill.total}</h2>

      <button
        onClick={() => window.print()}
        style={{
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
          marginTop: 20,
        }}
      >
        Print Bill
      </button>
    </div>
  );
}
