const QRCode = require("qrcode");
const { v4: uuidv4 } = require("uuid");
const db = require("../config/db");

// ================================
// 1️⃣ CREATE PAYMENT + QR CODE
// ================================
exports.createPayment = async (req, res) => {
  try {
    const { amount, patientName = null } = req.body;

    if (!amount) {
      return res.status(400).json({ message: "Amount is required" });
    }

    // Generate unique payment ID
    const paymentId = uuidv4();

    // URL used inside the QR code
    const paymentUrl = `http://localhost:5000/api/payments/confirm/${paymentId}`;

    // Convert URL to QR image
    const qrDataUrl = await QRCode.toDataURL(paymentUrl);

    // Save to DB
    await db.query(
      `INSERT INTO payments (payment_id, amount, status, patient_name, qr_code, created_at)
       VALUES (?, ?, 'pending', ?, ?, NOW())`,
      [paymentId, amount, patientName, qrDataUrl]
    );

    res.json({
      message: "QR Generated Successfully",
      paymentId,
      qrDataUrl,
      paymentUrl
    });

  } catch (err) {
    console.error("QR Payment Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// 2️⃣ GET PAYMENT STATUS
// ================================
exports.getPaymentStatus = async (req, res) => {
  try {
    const id = req.params.id;

    const [rows] = await db.query(
      "SELECT * FROM payments WHERE payment_id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error("Status Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================================
// 3️⃣ CONFIRM PAYMENT (Mock success)
// ================================
exports.confirmPayment = async (req, res) => {
  try {
    const id = req.params.id;

    const [result] = await db.query(
      `UPDATE payments SET status='paid', paid_at=NOW() WHERE payment_id=?`,
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json({ message: "Payment confirmed successfully" });

  } catch (err) {
    console.error("Confirm Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
