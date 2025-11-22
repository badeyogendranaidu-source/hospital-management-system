"use client";

import { useState } from "react";

export default function QRPage() {
  const [amount, setAmount] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQR = async () => {
    if (!amount) {
      alert("Please enter amount");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/payments/qr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });

      const data = await res.json();
      setQrCode(data.qrCode);

    } catch (err) {
      console.log("QR Error:", err);
      alert("Failed to generate QR");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        QR Code Payment
      </h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            marginRight: "10px",
          }}
        />

        <button
          onClick={generateQR}
          disabled={loading}
          style={{
            padding: "10px 20px",
            background: "#1a73e8",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate QR"}
        </button>
      </div>

      {qrCode && (
        <div>
          <h3>Scan & Pay</h3>
          <img src={qrCode} alt="QR Code" width="250" />
        </div>
      )}
    </div>
  );
}
