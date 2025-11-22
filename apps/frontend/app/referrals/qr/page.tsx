"use client";

import { useState } from "react";

export default function ReferralQRPage() {
  const [referralCode, setReferralCode] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const generateQR = () => {
    if (!referralCode) {
      alert("Please enter referral code");
      return;
    }

    const url = `http://localhost:5000/api/referrals/qr?referral_code=${referralCode}`;
    setQrUrl(url);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Referral QR Code</h1>

      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 18 }}>Enter Referral Code</label>
        <input
          type="text"
          value={referralCode}
          onChange={(e) => setReferralCode(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 5,
            borderRadius: 5,
            border: "1px solid #ccc",
          }}
        />
      </div>

      <button
        onClick={generateQR}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          borderRadius: 5,
          cursor: "pointer",
          border: "none",
        }}
      >
        Generate QR
      </button>

      {/* QR Preview */}
      {qrUrl && (
        <div style={{ marginTop: 30, textAlign: "center" }}>
          <h3>Your QR Code</h3>

          <img
            src={qrUrl}
            alt="Referral QR"
            style={{
              width: 250,
              height: 250,
              border: "1px solid #ddd",
              padding: 10,
              borderRadius: 10,
              background: "white",
            }}
          />

          {/* Download Button */}
          <a
            href={qrUrl}
            download={`referral-${referralCode}.png`}
            style={{
              display: "inline-block",
              marginTop: 15,
              background: "green",
              padding: "10px 20px",
              color: "white",
              borderRadius: 5,
              textDecoration: "none",
            }}
          >
            Download QR
          </a>
        </div>
      )}
    </div>
  );
}
