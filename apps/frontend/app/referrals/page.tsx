"use client";

import { useEffect, useState } from "react";

export default function ReferralRewardsPage() {
  const [rewards, setRewards] = useState([]);

  const loadRewards = async () => {
    const res = await fetch("http://localhost:5000/api/referrals");
    const data = await res.json();
    setRewards(data);
  };

  useEffect(() => {
    loadRewards();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ fontSize: 28, marginBottom: 20 }}>Referral Rewards</h1>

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
            <th style={th}>Referrer</th>
            <th style={th}>New Patient</th>
            <th style={th}>Points</th>
            <th style={th}>Created</th>
          </tr>
        </thead>

        <tbody>
          {rewards.map((r: any) => (
            <tr key={r.id}>
              <td style={td}>{r.id}</td>
              <td style={td}>{r.referrer_name}</td>
              <td style={td}>{r.new_patient_name}</td>
              <td style={td}>{r.reward_points}</td>
              <td style={td}>{r.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const th = { padding: 12, border: "1px solid #ddd" };
const td = { padding: 12, border: "1px solid #ddd" };
