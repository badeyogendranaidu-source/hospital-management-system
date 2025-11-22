let staff = [
  { id: 1, name: "John", role: "Nurse", salary: 20000 },
  { id: 2, name: "Anita", role: "Receptionist", salary: 15000 }
];

// GET All Staff
exports.getStaff = (req, res) => {
  res.json(staff);
};

// ADD New Staff
exports.addStaff = (req, res) => {
  const { name, role, salary } = req.body;

  if (!name || !role || !salary) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newStaff = {
    id: staff.length + 1,
    name,
    role,
    salary
  };

  staff.push(newStaff);

  res.json({
    message: "Staff added successfully",
    staff: newStaff
  });
};
