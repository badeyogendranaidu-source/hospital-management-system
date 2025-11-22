const jwt = require("jsonwebtoken");
const db = require("../config/db");
const SECRET = "HMS_PATIENT_SECRET";

exports.patientAuth = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "Unauthorized - Token missing" });

  try {
    const data = jwt.verify(token, SECRET);

    const [rows] = await db.query(
      "SELECT id, name, email FROM patients WHERE id = ?",
      [data.id]
    );

    if (!rows.length)
      return res.status(401).json({ message: "Invalid Token" });

    req.patient = rows[0];
    next();
  } catch (err) {
    res.status(401).json({ message: "Token expired or invalid" });
  }
};
