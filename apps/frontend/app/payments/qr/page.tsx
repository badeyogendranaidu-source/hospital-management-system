"use client";

import { useState } from "react";

export default function QRPage() {
  const [amount, setAmount] = useState("");
  const [qr, setQr] = useState("");
  const [paymentId, setPaymentId] = useState("");

  const generateQR = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert("Failed to generate QR");
        return;
      }

      setQr(data.qrDataUrl);
      setPaymentId(data.paymentId);
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Generate Payment QR
      </h1>

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={generateQR}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          background: "#1a73e8",
          color: "white",
          borderRadius: "6px",
        }}
      >
        Generate QR
      </button>

      {qr && (
        <div style={{ marginTop: "30px" }}>
          <h3>Scan to Pay</h3>
          <img src={qr} alt="QR Code" width={300} />
          <p style={{ marginTop: "10px" }}>Payment ID: {paymentId}</p>
        </div>
      )}
    </div>
  );
}
