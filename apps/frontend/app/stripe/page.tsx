"use client";
import { useState } from "react";

export default function StripePayment() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const payNow = async () => {
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/stripe/create-checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.url) {
      window.location.href = data.url;
    } else {
      alert("Error starting payment");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Stripe Online Payment</h1>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: 10, marginRight: 10 }}
      />

      <button
        onClick={payNow}
        disabled={loading}
        style={{ padding: "10px 20px", background: "blue", color: "#fff" }}
      >
        {loading ? "Please wait..." : "Pay Now"}
      </button>
    </div>
  );
}
