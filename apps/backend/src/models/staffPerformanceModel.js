const db = require("../config/db");

exports.getTopPerformers = async (limit = 10) => {
  const [rows] = await db.query(
    `
    SELECT s.id, s.name, s.role,
           SUM(p.patients_handled) AS patientsHandled,
           AVG(p.rating) AS avgRating
    FROM staff_performances p
    JOIN staffs s ON p.staff_id = s.id
    GROUP BY s.id, s.name, s.role
    ORDER BY patientsHandled DESC
    LIMIT ?
    `,
    [limit]
  );
  return rows;
};
