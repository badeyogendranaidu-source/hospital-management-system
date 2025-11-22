const express = require("express");
const { getBills, addBill, getBillById } = require("../controllers/billController");

const router = express.Router();

router.get("/", getBills);
router.post("/", addBill);

// ⭐ ADD THIS ⭐
router.get("/:id", getBillById);

module.exports = router;
