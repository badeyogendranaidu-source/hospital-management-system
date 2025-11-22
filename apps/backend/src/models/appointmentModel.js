const db = require("../config/db");

// Create appointment (online or walk-in)
exports.createAppointment = async (data) => {
  const sql = `INSERT INTO appointments
    (patient_id, patient_name, patient_phone, doctor_id, department, scheduled_date, scheduled_time, status, source)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const params = [
    data.patient_id || null,
    data.patient_name || null,
    data.patient_phone || null,
    data.doctor_id || null,
    data.department || null,
    data.scheduled_date,
    data.scheduled_time || null,
    data.status || "booked",
    data.source || "online",
  ];

  const [result] = await db.query(sql, params);
  return { insertId: result.insertId };
};

// Assign token to appointment
exports.assignTokenToAppointment = async (appointmentId, token) => {
  const [result] = await db.query(
    `UPDATE appointments SET token = ?, status = 'confirmed' WHERE id = ?`,
    [token, appointmentId]
  );
  return result.affectedRows;
};

// Get one appointment
exports.getAppointmentById = async (id) => {
  const [rows] = await db.query(
    `SELECT * FROM appointments WHERE id = ?`,
    [id]
  );
  return rows[0];
};

// List appointments (for queue display)
exports.listAppointmentsForDate = async (date, opts = {}) => {
  const params = [date];
  let sql = `SELECT * FROM appointments WHERE scheduled_date = ?`;

  if (opts.department) {
    sql += ` AND department = ?`;
    params.push(opts.department);
  }

  if (opts.doctor_id) {
    sql += ` AND doctor_id = ?`;
    params.push(opts.doctor_id);
  }

  sql += ` ORDER BY token IS NULL, token, scheduled_time, created_at`;

  const [rows] = await db.query(sql, params);
  return rows;
};
