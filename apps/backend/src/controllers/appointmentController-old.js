let appointments = [];

exports.getAppointments = (req, res) => {
  res.json(appointments);
};

exports.addAppointment = (req, res) => {
  const { patientName, date, time, reason } = req.body;

  if (!patientName || !date || !time || !reason) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newAppointment = {
    id: appointments.length + 1,
    patientName,
    date,
    time,
    reason,
  };

  appointments.push(newAppointment);

  res.json({
    message: "Appointment added successfully",
    appointment: newAppointment,
  });
};
