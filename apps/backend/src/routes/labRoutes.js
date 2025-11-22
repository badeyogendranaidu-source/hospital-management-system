const express = require("express");
const { getLabTests, addLabTest } = require("../controllers/labController");

const router = express.Router();

router.get("/", getLabTests);
router.post("/", addLabTest);

module.exports = router;
