const express = require("express");
const router = express.Router();
const doctorCtrl = require("../controllers/doctorController");

router.get("/appointments/today/:doctorId", doctorCtrl.getTodayAppointments);
router.get("/queue/:doctorId", doctorCtrl.getDoctorQueue);

router.post("/consultation", doctorCtrl.addConsultation);
router.post("/prescription", doctorCtrl.addPrescription);

router.get("/history/:doctorId", doctorCtrl.getConsultationHistory);

module.exports = router;
