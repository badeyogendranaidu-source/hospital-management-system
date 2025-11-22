const db = require("../config/db");

// =======================================
// 1. Today's Appointments for Doctor
// =======================================
exports.getTodayAppointments = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;
    const today = new Date().toISOString().slice(0, 10);

    const [rows] = await db.query(
      `SELECT * FROM appointments 
       WHERE doctor_id = ? AND scheduled_date = ?
       ORDER BY token ASC`,
      [doctorId, today]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =======================================
// 2. Get Doctor Queue (linked with Tokens)
// =======================================
exports.getDoctorQueue = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;
    const today = new Date().toISOString().slice(0, 10);

    const [rows] = await db.query(
      `SELECT * FROM appointments 
       WHERE doctor_id = ? AND scheduled_date = ?
       ORDER BY token ASC`,
      [doctorId, today]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =======================================
// 3. Add Consultation Notes
// =======================================
exports.addConsultation = async (req, res) => {
  try {
    const { appointment_id, doctor_id, patient_id, notes, diagnosis } = req.body;

    await db.query(
      `INSERT INTO doctor_consultations 
       (appointment_id, doctor_id, patient_id, notes, diagnosis)
       VALUES (?, ?, ?, ?, ?)`,
      [appointment_id, doctor_id, patient_id, notes, diagnosis]
    );

    res.json({ message: "Consultation saved successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =======================================
// 4. Add Prescription
// =======================================
exports.addPrescription = async (req, res) => {
  try {
    const { appointment_id, doctor_id, patient_id, medicines } = req.body;

    await db.query(
      `INSERT INTO prescriptions 
       (appointment_id, doctor_id, patient_id, medicines)
       VALUES (?, ?, ?, ?)`,
      [appointment_id, doctor_id, patient_id, JSON.stringify(medicines)]
    );

    res.json({ message: "Prescription submitted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =======================================
// 5. Get Past Consultations History
// =======================================
exports.getConsultationHistory = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;

    const [rows] = await db.query(
      `SELECT * FROM doctor_consultations 
       WHERE doctor_id = ?
       ORDER BY created_at DESC`,
      [doctorId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
