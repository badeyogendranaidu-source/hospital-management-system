const db = require("../config/db");
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

exports.createStripeCheckout = async (req, res) => {
  try {
    const { amount } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "inr",
            unit_amount: amount * 100,
            product_data: { name: "Hospital Bill Payment" }
          },
          quantity: 1
        }
      ],
      success_url: "http://localhost:3000/stripe/success",
      cancel_url: "http://localhost:3000/stripe/cancel"
    });

    // SAVE PAYMENT IN DB
    await db.query(
      `INSERT INTO payments (amount, status, stripe_session_id)
       VALUES (?, ?, ?)`,
      [amount, "pending", session.id]
    );

    res.json({ url: session.url });
  } catch (err) {
    console.error("Checkout Error:", err);
    res.status(500).json({ message: "Checkout failed" });
  }
};
