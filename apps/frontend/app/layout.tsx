import "./globals.css";

export const metadata = {
  title: "Hospital Management System",
  description: "Admin Dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ display: "flex", height: "100vh", margin: 0 }}>

        {/* ---------- SIDEBAR ---------- */}
        <aside
  style={{
    width: "240px",
    background: "#1e293b",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",   // pushes logout to bottom
    height: "100vh",                   // FULL HEIGHT FIX
  }}
>

          <h2 style={{ marginBottom: "20px", fontSize: "22px" }}>
            🏥 Hospital Admin
          </h2>
          <a href="/dashboard" style={linkStyle}>📊 Dashboard</a>
          <a href="/patients" style={linkStyle}>👨‍⚕️ Patients</a>
          <a href="/doctors" style={linkStyle}>🩺 Doctors</a>
          <a href="/appointments" style={linkStyle}>📅 Appointments</a>
          <a href="/bills" style={linkStyle}>💳 Billing</a>
          <a href="/pharmacy" style={linkStyle}>💊 Pharmacy</a>
          <a href="/labs" style={linkStyle}>🧪 Lab Tests</a>
          <a href="/rooms" style={linkStyle}>🚪 Rooms</a>
          <a href="/staff" style={linkStyle}>👥 Staff</a>
          <a href="/payments" style={linkStyle}>💰 Payments</a>
          <a href="/payments/qr" style={linkStyle}> 🔳 QR code</a>
          <a href="/staff/analytics" style={linkStyle}> Staff Analytics</a>
          <a href="/reviews" style={linkStyle}> ⭐ Reviews</a>
          <a href="/website" style={linkStyle}> 🌐 White Label Website</a>
          <a href="/website/doctors" style={linkStyle}>👨‍⚕️ Our Doctors</a>
          <a href="/referrals" style={linkStyle}>🎁 Referral Rewards</a>
          <a href="/referrals/qr" style={linkStyle}>🔳 Referral QR</a>



          <div style={{ marginTop: "auto" }}>
            <a href="/login" style={{ ...linkStyle, color: "#f00000ff" }}>🚪 Logout</a>
          </div>
        </aside>

        {/* ----------- MAIN CONTENT ----------- */}
        <main style={{ padding: "20px", width: "100%", background: "#f1f5f9", overflowY: "auto" }}>
          {children}
        </main>

      </body>
    </html>
  );
}

const linkStyle: any = {
  color: "white",
  textDecoration: "none",
  padding: "10px 14px",
  borderRadius: "6px",
  fontSize: "16px",
  display: "block",
};

