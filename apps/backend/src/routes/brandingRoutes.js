const express = require("express");
const router = express.Router();
const db = require("../config/db");

// get branding settings
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM hospital_branding LIMIT 1");
  res.json(rows[0]);
});

module.exports = router;
