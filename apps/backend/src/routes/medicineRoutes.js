const express = require("express");
const { getMedicines, addMedicine } = require("../controllers/medicineController");

const router = express.Router();

router.get("/", getMedicines);
router.post("/", addMedicine);

module.exports = router;
