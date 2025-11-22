console.log("LOADED: paymentRoutes.js");

const express = require("express");
const {
  createPayment,
  getPaymentStatus,
  confirmPayment
} = require("../controllers/paymentController");

const db = require("../config/db");

const router = express.Router();

// Test route
router.get("/check", (req, res) => {
  res.send("Payments route file is updated");
});

// Create QR
router.post("/create", createPayment);

// Status
router.get("/status/:id", getPaymentStatus);

// Confirm
router.get("/confirm/:id", confirmPayment);

// Payment history
router.get("/history", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM payments ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("History Load Error:", err);
    res.status(500).json({ message: "Database error" });
  }
});

module.exports = router;
