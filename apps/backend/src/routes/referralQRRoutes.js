const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");

router.get("/qr", async (req, res) => {
  try {
    const { referral_code } = req.query;

    if (!referral_code) {
      return res.status(400).json({ message: "Referral code required" });
    }

    const qr = await QRCode.toBuffer(referral_code);

    res.setHeader("Content-Type", "image/png");
    res.send(qr);

  } catch (err) {
    res.status(500).json({ message: "QR generation error" });
  }
});

module.exports = router;
