const Patient = require("../models/patientModel");
const Referral = require("../models/referralModel");

// Generate unique referral code
function generateReferralCode(name, id) {
  return (name.substring(0, 3) + id).toUpperCase();
}

// =====================================
// Get all patients
// =====================================
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.getAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =====================================
// Get one patient
// =====================================
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.getById(req.params.id);
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =====================================
// ADD PATIENT + REFERRAL LOGIC
// =====================================
exports.addPatient = async (req, res) => {
  try {
    const { name, age, gender, disease, phone, address, referral_code } = req.body;

    // Required fields
    if (!name || !age || !gender || !disease || !phone || !address) {
      return res.status(400).json({ message: "All fields required" });
    }

    // 1) Create patient first
    const newId = await Patient.create({
      name,
      age,
      gender,
      disease,
      phone,
      address
    });

    // 2) Generate referral code for this patient
    const newReferralCode = generateReferralCode(name, newId);
    await Patient.update(newId, { referral_code: newReferralCode });

    // 3) If referral_code was used
    if (referral_code && referral_code.trim() !== "") {
      const referrer = await Patient.getByReferralCode(referral_code);

      if (referrer) {
        // reward referrer
        await Referral.createReferralReward(referrer.id, newId);

        console.log("Referral reward added for:", referrer.name);
      }
    }

    // 4) Return new patient data
    const patient = await Patient.getById(newId);

    res.json({
      message: "Patient added successfully",
      patient,
    });

  } catch (err) {
    console.error("ADD PATIENT ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// =====================================
// UPDATE PATIENT
// =====================================
exports.updatePatient = async (req, res) => {
  try {
    const updated = await Patient.update(req.params.id, req.body);
    res.json({ message: "Updated successfully", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// =====================================
// DELETE PATIENT
// =====================================
exports.deletePatient = async (req, res) => {
  try {
    const removed = await Patient.remove(req.params.id);
    res.json({ message: "Deleted successfully", removed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
