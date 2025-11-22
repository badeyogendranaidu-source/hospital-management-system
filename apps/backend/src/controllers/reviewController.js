const Review = require("../models/reviewModel");
const db = require("../config/db");

// Add review
exports.addReview = async (req, res) => {
  try {
    const { patientName, doctor_id, rating, comment } = req.body;

    if (!patientName || !rating) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Find or create patient
    let patient_id;

    const [existing] = await db.query(
      "SELECT id FROM patients WHERE name = ? LIMIT 1",
      [patientName]
    );

    if (existing.length > 0) {
      patient_id = existing[0].id;
    } else {
      // create minimal patient
      const [result] = await db.query(
        "INSERT INTO patients (name, created_at) VALUES (?, NOW())",
        [patientName]
      );
      patient_id = result.insertId;
    }

    // Insert review
    const id = await Review.addReview({
      patient_id,
      doctor_id: doctor_id || null,
      rating,
      comment,
    });

    res.json({ message: "Review added", id });
  } catch (err) {
    console.error("Review error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.getAllReviews();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get reviews for doctor
exports.getDoctorReviews = async (req, res) => {
  try {
    const doctor_id = req.params.doctorId;
    const reviews = await Review.getDoctorReviews(doctor_id);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
