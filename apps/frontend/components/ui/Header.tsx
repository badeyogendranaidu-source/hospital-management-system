"use client";

import Link from "next/link";

export default function Header() {
  return (
    <div style={{
      backgroundColor: "#0070f3",
      padding: "15px 30px",
      display: "flex",
      gap: "20px",
      alignItems: "center",
      color: "white"
    }}>
      <Link href="/dashboard" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
        Dashboard
      </Link>

      <Link href="/appointments" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
        Appointments
      </Link>

      <Link href="/login" style={{ color: "white", textDecoration: "none", fontWeight: "bold", marginLeft: "auto" }}>
        Logout
      </Link>
    </div>
  );
}
