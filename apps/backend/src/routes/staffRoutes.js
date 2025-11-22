const express = require("express");
const router = express.Router();

const { createStripeCheckout } = require("../controllers/stripeController");

router.post("/create-checkout", createStripeCheckout);

module.exports = router;
