const Staff = require("../models/staffModel");
const Attendance = require("../models/staffAttendanceModel");
const Performance = require("../models/staffPerformanceModel");

exports.getOverview = async (req, res) => {
  try {
    const totalStaff = await Staff.getTotalStaff();
    const activeStaff = await Staff.getActiveStaff();
    const roles = await Staff.getRoleCounts();

    res.json({
      totalStaff,
      activeStaff,
      roles
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAttendanceSummary = async (req, res) => {
  try {
    const month = parseInt(req.query.month);
    const year = parseInt(req.query.year);

    const summary = await Attendance.getAttendanceSummary(month, year);

    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTopPerformers = async (req, res) => {
  try {
    const limit = req.query.limit || 10;

    const performers = await Performance.getTopPerformers(limit);

    res.json(performers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
