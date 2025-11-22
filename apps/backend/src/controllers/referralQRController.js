const QRCode = require("qrcode");

exports.generateReferralQR = async (req, res) => {
  try {
    const { referral_code } = req.query;

    if (!referral_code) {
      return res.status(400).json({ message: "Referral code required" });
    }

    const referralLink = `http://localhost:3000/website/register?ref=${referral_code}`;

    const qrImage = await QRCode.toDataURL(referralLink);

    res.json({
      referral_code,
      referral_link: referralLink,
      qr_image: qrImage,
    });
  } catch (err) {
    console.error("QR ERROR:", err);
    res.status(500).json({ message: "Failed to generate QR" });
  }
};
