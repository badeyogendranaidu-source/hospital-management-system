const db = require("../config/db");

exports.createTokenLog = async (appointmentId, queueId, token) => {
  const [res] = await db.query(
    `INSERT INTO token_logs (appointment_id, queue_id, token, status)
     VALUES (?, ?, ?, 'waiting')`,
    [appointmentId, queueId, token]
  );
  return res.insertId;
};

exports.updateTokenLogStatus = async (logId, status, calledBy = null) => {
  await db.query(
    `UPDATE token_logs 
     SET status = ?, called_by = ?, called_at = ? 
     WHERE id = ?`,
    [status, calledBy, status === "called" ? new Date() : null, logId]
  );
};
