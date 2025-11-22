const db = require("../config/db");

exports.addReview = async ({ patient_id, doctor_id, rating, comment }) => {
  const [result] = await db.query(
    `INSERT INTO reviews (patient_id, doctor_id, rating, comment)
     VALUES (?, ?, ?, ?)`,
    [patient_id, doctor_id, rating, comment]
  );
  return result.insertId;
};

exports.getDoctorReviews = async (doctor_id) => {
  const [rows] = await db.query(
    `SELECT r.*, p.name AS patientName 
     FROM reviews r
     LEFT JOIN patients p ON r.patient_id = p.id
     WHERE doctor_id = ?
     ORDER BY r.id DESC`,
    [doctor_id]
  );
  return rows;
};

exports.getAverageRating = async (doctor_id) => {
  const [[row]] = await db.query(
    `SELECT AVG(rating) AS avgRating 
     FROM reviews 
     WHERE doctor_id = ?`,
    [doctor_id]
  );
  return row.avgRating || 0;
};

exports.getAllReviews = async () => {
  const [rows] = await db.query(
    `SELECT r.*, p.name AS patientName, d.name AS doctorName
     FROM reviews r
     LEFT JOIN patients p ON r.patient_id = p.id
     LEFT JOIN doctors d ON r.doctor_id = d.id
     ORDER BY r.id DESC`
  );
  return rows;
};
