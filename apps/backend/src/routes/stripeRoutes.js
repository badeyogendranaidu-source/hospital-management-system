const express = require("express");
const router = express.Router();

const { createStripeCheckout } = require("../controllers/stripeController");
const { handleWebhook } = require("../controllers/stripeWebhook");

// Create Stripe checkout session
router.post("/create-checkout", createStripeCheckout);

// Stripe webhook
router.post(
  "/webhook",
  express.json({ type: "application/json" }),
  handleWebhook
);

module.exports = router;
