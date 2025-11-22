const db = require("../config/db");

exports.getTodayAppointmentsByDoctor = async (doctorId, date) => {
  const [rows] = await db.query(
    `SELECT * FROM appointments
     WHERE doctor_id = ? AND scheduled_date = ?
     ORDER BY token ASC, scheduled_time`,
    [doctorId, date]
  );
  return rows;
};

exports.getDoctorConsultations = async (doctorId) => {
  const [rows] = await db.query(
    `SELECT * FROM doctor_consultations WHERE doctor_id = ? ORDER BY created_at DESC`,
    [doctorId]
  );
  return rows;
};

exports.createConsultation = async ({ appointment_id, doctor_id, patient_id, notes, diagnosis }) => {
  const [res] = await db.query(
    `INSERT INTO doctor_consultations (appointment_id, doctor_id, patient_id, notes, diagnosis) VALUES (?, ?, ?, ?, ?)`,
    [appointment_id, doctor_id, patient_id || null, notes || null, diagnosis || null]
  );
  return res.insertId;
};

exports.createPrescription = async ({ appointment_id, doctor_id, patient_id, medicines }) => {
  const medicinesStr = typeof medicines === "string" ? medicines : JSON.stringify(medicines || {});
  const [res] = await db.query(
    `INSERT INTO prescriptions (appointment_id, doctor_id, patient_id, medicines) VALUES (?, ?, ?, ?)`,
    [appointment_id, doctor_id, patient_id || null, medicinesStr]
  );
  return res.insertId;
};
