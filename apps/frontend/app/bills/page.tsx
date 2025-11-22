"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function BillsPage() {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/bills")
      .then((res) => res.json())
      .then((data) => setBills(data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>Billing</h1>

      {/* CREATE BILL BUTTON */}
      <Link href="/bills/add">
        <button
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
          + Create New Bill
        </button>
      </Link>

      {/* BILL TABLE */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>
              Patient Name
            </th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>Total</th>
            <th style={{ padding: "12px", border: "1px solid #ddd" }}>
              Date
            </th>
          </tr>
        </thead>

        <tbody>
          {bills.map((bill: any) => (
            <tr key={bill.id}>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                {bill.id}
              </td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                {bill.patientName}
              </td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                ₹{bill.total}
              </td>
              <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                {new Date(bill.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
