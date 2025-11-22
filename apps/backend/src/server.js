const express = require("express");
const cors = require("cors");
const path = require("path");

// ======================================================
// FORCE LOAD ROOT .env
// ======================================================
const envPath = path.resolve(__dirname, "../../../.env");
console.log("Loading .env from:", envPath);

require("dotenv").config({ path: envPath });

// Debug log
console.log("Loaded STRIPE KEY =", process.env.STRIPE_SECRET_KEY);

// ======================================================
const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const billRoutes = require("./routes/billRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const staffRoutes = require("./routes/staffRoutes");
const roomRoutes = require("./routes/roomRoutes");
const labRoutes = require("./routes/labRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const stripeRoutes = require("./routes/stripeRoutes");
const staffAnalyticsRoutes = require("./routes/staffAnalyticsRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const referralQRRoutes = require("./routes/referralQRRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/bills", billRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/labs", labRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/stripe", stripeRoutes);
app.use("/api/staff-analytics", staffAnalyticsRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/branding", require("./routes/brandingRoutes"));
app.use("/api/referrals", referralQRRoutes);

app.get("/", (req, res) => {
  res.send("Hospital Management Backend Running...");
});


app.listen(5000, () => {
  console.log("Backend server running on port 5000");
});
