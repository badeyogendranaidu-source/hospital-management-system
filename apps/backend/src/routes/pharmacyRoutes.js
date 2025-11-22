const express = require("express");
const router = express.Router();

const medicines = [
  { id: 1, name: "Paracetamol", quantity: 50, price: 20 },
  { id: 2, name: "Amoxicillin", quantity: 30, price: 100 },
];

router.get("/", (req, res) => {
  res.json(medicines);
});

router.post("/", (req, res) => {
  const { name, quantity, price } = req.body;

  if (!name || !quantity || !price) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newMed = {
    id: medicines.length + 1,
    name,
    quantity,
    price,
  };

  medicines.push(newMed);

  res.json({
    message: "Medicine added successfully",
    medicine: newMed,
  });
});

module.exports = router;
