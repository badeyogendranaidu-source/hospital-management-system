const db = require("../config/db");

exports.getRoleCounts = async () => {
  const [rows] = await db.query(`
    SELECT role, COUNT(*) AS count
    FROM staffs
    GROUP BY role
  `);
  return rows;
};

exports.getTotalStaff = async () => {
  const [rows] = await db.query(`SELECT COUNT(*) AS total FROM staffs`);
  return rows[0].total;
};

exports.getActiveStaff = async () => {
  const [rows] = await db.query(`
    SELECT COUNT(*) AS active FROM staffs WHERE status = 'active'
  `);
  return rows[0].active;
};
