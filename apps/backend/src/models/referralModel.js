const db = require("../config/db");

exports.createReferralReward = async (referrer_id, new_patient_id, points = 10) => {
  const [res] = await db.query(
    `INSERT INTO referral_rewards (referrer_id, new_patient_id, reward_points)
     VALUES (?, ?, ?)`,
    [referrer_id, new_patient_id, points]
  );
  return res.insertId;
};

exports.getRewardsByPatient = async (patient_id) => {
  const [rows] = await db.query(
    `SELECT * FROM referral_rewards WHERE referrer_id = ? ORDER BY id DESC`,
    [patient_id]
  );
  return rows;
};
exports.getAllRewards = async () => {
  const [rows] = await db.query("SELECT * FROM referral_rewards ORDER BY id DESC");
  return rows;
};
