const express = require("express");
const router = express.Router();
const controller = require("../controllers/staffAnalyticsController");

router.get("/overview", controller.getOverview);
router.get("/attendance", controller.getAttendanceSummary);
router.get("/top-performers", controller.getTopPerformers);

module.exports = router;
