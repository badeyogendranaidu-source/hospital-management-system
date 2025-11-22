const db = require("../config/db");

exports.handleWebhook = async (req, res) => {
  try {
    const event = req.body;

    console.log("🔥 Incoming Webhook:", event.type);

    // Only handle checkout session completed
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      console.log("➡ Updating DB for session:", session.id);

      await db.query(
        `UPDATE payments 
         SET status = ?, paid_at = NOW() 
         WHERE stripe_session_id = ?`,
        ["paid", session.id]
      );

      console.log("✅ Payment updated in DB");
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook Error:", err);
    res.status(500).json({ error: "Webhook failed" });
  }
};
