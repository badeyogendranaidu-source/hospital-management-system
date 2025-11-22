const Patient = require("../models/patientModel");

// -----------------------------------------------------
// Get All Patients
// -----------------------------------------------------
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.getAll();
    res.json(patients);
  } catch (err) {
    console.error("GET PATIENTS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// -----------------------------------------------------
// Get Single Patient
// -----------------------------------------------------
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.getById(req.params.id);
    res.json(patient);
  } catch (err) {
    console.error("GET PATIENT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// -----------------------------------------------------
// Add Patient
// -----------------------------------------------------
exports.addPatient = async (req, res) => {
  try {
    const { name, age, gender, disease, phone, address } = req.body;

    // Validation
    if (!name || !age || !gender || !disease || !phone || !address) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Create new patient
    const id = await Patient.create({
      name,
      age,
      gender,
      disease,
      phone,
      address,
    });

    // Fetch the created patient
    const patient = await Patient.getById(id);

    res.json({ message: "Patient added", patient });
  } catch (err) {
    console.error("ADD PATIENT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// -----------------------------------------------------
// Update Patient
// -----------------------------------------------------
exports.updatePatient = async (req, res) => {
  try {
    const updated = await Patient.update(req.params.id, req.body);

    if (updated === 0) {
      return res.status(400).json({ message: "Nothing updated" });
    }

    res.json({ message: "Updated successfully" });
  } catch (err) {
    console.error("UPDATE PATIENT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// -----------------------------------------------------
// Delete Patient
// -----------------------------------------------------
exports.deletePatient = async (req, res) => {
  try {
    const removed = await Patient.remove(req.params.id);

    if (removed === 0) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("DELETE PATIENT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
