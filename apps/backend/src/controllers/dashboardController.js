const db = require("../config/db");

// ================================
// DASHBOARD OVERVIEW CONTROLLER
// ================================
exports.getDashboardData = async (req, res) => {
  try {
    // Total Counts
    const [[{ totalPatients }]] = await db.query(
      "SELECT COUNT(*) AS totalPatients FROM patients"
    );

    const [[{ totalDoctors }]] = await db.query(
      "SELECT COUNT(*) AS totalDoctors FROM doctors"
    );

    const [[{ totalRooms }]] = await db.query(
      "SELECT COUNT(*) AS totalRooms FROM rooms"
    );

    const [[{ totalMedicines }]] = await db.query(
      "SELECT COUNT(*) AS totalMedicines FROM medicines"
    );

    const [[{ totalStaff }]] = await db.query(
      "SELECT COUNT(*) AS totalStaff FROM staffs"
    );

    const [[{ totalAppointments }]] = await db.query(
      "SELECT COUNT(*) AS totalAppointments FROM appointments"
    );

    // Recent Patients
    const [recentPatients] = await db.query(
      "SELECT id, name, age, disease FROM patients ORDER BY id DESC LIMIT 5"
    );

    // Recent Appointments
    const [recentAppointments] = await db.query(
      `SELECT a.id, p.name AS patient, d.name AS doctor, a.scheduled_date AS date
       FROM appointments a
       LEFT JOIN patients p ON a.patient_id = p.id
       LEFT JOIN doctors d ON a.doctor_id = d.id
       ORDER BY a.id DESC LIMIT 5`
    );

    // Recent Bills (optional)
    let recentBills = [];
    try {
      [recentBills] = await db.query(
        `SELECT id, patientName, total, createdAt FROM bills ORDER BY id DESC LIMIT 5`
      );
    } catch (err) {
      recentBills = [];
    }

    res.json({
      totalPatients,
      totalDoctors,
      totalRooms,
      totalMedicines,
      totalStaff,
      totalAppointments,
      recentPatients,
      recentAppointments,
      recentBills,
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ message: "Dashboard load failed" });
  }
};
