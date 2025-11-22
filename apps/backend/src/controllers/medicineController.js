// src/controllers/medicineController.js

let medicines = [
  { id: 1, name: "Paracetamol", stock: 100, price: 20 },
  { id: 2, name: "Amoxicillin", stock: 50, price: 50 }
];

// GET all medicines
exports.getMedicines = (req, res) => {
  res.json(medicines);
};

// ADD new medicine
exports.addMedicine = (req, res) => {
  const { name, stock, price } = req.body;

  if (!name || !stock || !price) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newMedicine = {
    id: medicines.length + 1,
    name,
    stock,
    price
  };

  medicines.push(newMedicine);

  res.json({
    message: "Medicine added successfully",
    medicine: newMedicine
  });
};
