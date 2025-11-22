const db = require("../config/db");

exports.getAttendanceSummary = async (month, year) => {
  const [rows] = await db.query(
    `
    SELECT status, COUNT(*) AS count
    FROM staff_attendances
    WHERE MONTH(attendance_date) = ? AND YEAR(attendance_date) = ?
    GROUP BY status
    `,
    [month, year]
  );
  return rows;
};
