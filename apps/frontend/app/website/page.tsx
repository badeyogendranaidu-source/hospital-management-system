"use client";
import { useEffect, useState } from "react";

export default function WebsiteHome() {
  const [branding, setBranding] = useState<any>(null);

  const loadBranding = async () => {
    const res = await fetch("http://localhost:5000/api/branding");
    const data = await res.json();
    setBranding(data);
  };

  useEffect(() => {
    loadBranding();
  }, []);

  if (!branding) return <p>Loading...</p>;

  return (
    <div>
      {/* Header */}
      <header style={{
        background: branding.primary_color,
        color: "white",
        padding: "20px",
        textAlign: "center"
      }}>
        <img src={branding.logo_url} alt="logo" style={{ height: 80 }} />
        <h1>{branding.name}</h1>
      </header>

      {/* About Section */}
      <section style={{ padding: 40 }}>
        <h2>About Us</h2>
        <p>{branding.about}</p>
      </section>

      {/* Contact */}
      <section style={{ padding: 40, background: "#f8f8f8" }}>
        <h2>Contact</h2>
        <p>📞 {branding.phone}</p>
        <p>📧 {branding.email}</p>
        <p>📍 {branding.address}</p>
      </section>
    </div>
  );
}
