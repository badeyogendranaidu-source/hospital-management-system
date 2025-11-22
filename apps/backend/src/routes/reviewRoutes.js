const express = require("express");
const router = express.Router();
const controller = require("../controllers/reviewController");

// Add review
router.post("/", controller.addReview);

// Get all reviews (admin view)
router.get("/", controller.getAllReviews);

// Get reviews for one doctor
router.get("/doctor/:doctorId", controller.getDoctorReviews);

module.exports = router;
