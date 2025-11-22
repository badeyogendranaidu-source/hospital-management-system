const db = require("../config/db");

/**
 * GET /api/payments/history
 * Fetch all payments (sorted by newest first)
 */
exports.getPaymentHistory = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        payment_id,
        amount,
        patient_id,
        patient_name,
        status,
        stripe_session_id,
        created_at,
        paid_at
      FROM payments
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.log("History Error:", err);
    res.status(500).json({ message: "Failed to fetch payment history" });
  }
};
