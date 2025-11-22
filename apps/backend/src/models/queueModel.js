const db = require("../config/db");

// Get or create queue row for date/department/doctor
exports.getOrCreateQueue = async (queueDate, department = null, doctorId = null) => {
  const [rows] = await db.query(
    `SELECT * FROM appointment_queue 
     WHERE queue_date = ? AND department <=> ? AND doctor_id <=> ?`,
    [queueDate, department, doctorId]
  );

  // exists → return existing
  if (rows.length) return rows[0];

  // create new queue row
  const [res] = await db.query(
    `INSERT INTO appointment_queue (queue_date, department, doctor_id, last_token_no)
     VALUES (?, ?, ?, 0)`,
    [queueDate, department, doctorId]
  );

  const [newRows] = await db.query(
    `SELECT * FROM appointment_queue WHERE id = ?`,
    [res.insertId]
  );

  return newRows[0];
};

// Increase token number safely
exports.incrementToken = async (queueId) => {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // increment
    await conn.query(
      `UPDATE appointment_queue 
       SET last_token_no = last_token_no + 1 
       WHERE id = ?`,
      [queueId]
    );

    // get new value
    const [rows] = await conn.query(
      `SELECT last_token_no FROM appointment_queue WHERE id = ?`,
      [queueId]
    );

    await conn.commit();
    conn.release();

    return rows[0].last_token_no;
  } catch (err) {
    await conn.rollback();
    conn.release();
    throw err;
  }
};
