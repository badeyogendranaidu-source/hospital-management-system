const express = require("express");
const router = express.Router();
const controller = require("../controllers/appointmentController");

// Book appointment + generate token
router.post("/book", controller.createBooking);

// Get queue (by date, department, doctor)
router.get("/queue", controller.getQueueForDate);

// Call next patient
router.post("/call-next", controller.callNext);



module.exports = router;
