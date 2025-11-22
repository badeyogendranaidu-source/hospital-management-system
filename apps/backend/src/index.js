const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ---------------------------
// IMPORT ROUTES
// ---------------------------
const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const staffRoutes = require("./routes/staffRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const referralQRRoutes = require("./routes/referralQRRoutes"); // <-- IMPORTANT

// ---------------------------
// USE ROUTES
// ---------------------------
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/referrals", referralQRRoutes); // <-- IMPORTANT

// ---------------------------
// ROOT API CHECK
// ---------------------------
app.get("/", (req, res) => {
  res.send("Hospital Management Backend Running...");
});

// ---------------------------
// START SERVER
// ---------------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
