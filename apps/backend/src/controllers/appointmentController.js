const Appointment = require("../models/appointmentModel");
const Queue = require("../models/queueModel");
const TokenLog = require("../models/tokenLogModel");
const db = require("../config/db");

// Create appointment & generate token
exports.createBooking = async (req, res) => {
  try {
    const payload = req.body;

    const { insertId } = await Appointment.createAppointment(payload);

    const queueDate = payload.scheduled_date;
    const queueRow = await Queue.getOrCreateQueue(
      queueDate,
      payload.department || null,
      payload.doctor_id || null
    );

    const tokenNo = await Queue.incrementToken(queueRow.id);

    const deptAbbr = (payload.department || "OPD")
      .slice(0, 3)
      .toUpperCase();

    const token = `${deptAbbr}-${String(tokenNo).padStart(3, "0")}`;

    await Appointment.assignTokenToAppointment(insertId, token);

    await TokenLog.createTokenLog(insertId, queueRow.id, token);

    const appointment = await Appointment.getAppointmentById(insertId);

    return res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (err) {
    console.error("BOOKING ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
};

// List queue
exports.getQueueForDate = async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);

    const opts = {
      department: req.query.department || null,
      doctor_id: req.query.doctor_id || null,
    };

    const rows = await Appointment.listAppointmentsForDate(date, opts);

    return res.json(rows);
  } catch (err) {
    console.error("QUEUE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// Call next
exports.callNext = async (req, res) => {
  try {
    const { queue_date, department, doctor_id, called_by } = req.body;

    const list = await Appointment.listAppointmentsForDate(queue_date, {
      department,
      doctor_id,
    });

    const next = list.find(
      (a) =>
        a.status === "confirmed" ||
        a.status === "booked" ||
        a.status === "checked_in"
    );

    if (!next)
      return res.status(404).json({ message: "No waiting patients" });

    await db.query(
      `UPDATE appointments SET status = 'in_consultation' WHERE id = ?`,
      [next.id]
    );

    const [logs] = await db.query(
      `SELECT * FROM token_logs WHERE appointment_id = ? ORDER BY created_at DESC LIMIT 1`,
      [next.id]
    );

    if (logs.length) {
      await TokenLog.updateTokenLogStatus(logs[0].id, "called", called_by);
    }

    const updated = await Appointment.getAppointmentById(next.id);

    return res.json({
      message: "Called next patient",
      appointment: updated,
    });
  } catch (err) {
    console.error("CALL NEXT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
