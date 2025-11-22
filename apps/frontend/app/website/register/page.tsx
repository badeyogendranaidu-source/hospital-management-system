"use client";

import { useSearchParams } from "next/navigation";

export default function WebsiteRegister() {
  const params = useSearchParams();
  const ref = params.get("ref");

  return (
    <div style={{ padding: 40 }}>
      <h1>Patient Signup</h1>

      <label>Referral Code</label>
      <input
        defaultValue={ref || ""}
        style={{ width: "300px", padding: 8, borderRadius: 5 }}
      />

      {/* other signup fields... */}
    </div>
  );
}
