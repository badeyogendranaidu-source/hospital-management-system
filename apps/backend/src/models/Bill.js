// apps/backend/src/models/Bills.js
// Simple in-memory bills array (replace with DB later)
const bills = [
  {
    id: 1,
    patientName: "Rahul",
    items: [
      { desc: "Consultation", qty: 1, price: 200 },
      { desc: "Paracetamol", qty: 2, price: 20 }
    ],
    total: 240,
    createdAt: new Date().toISOString()
  }
];

module.exports = bills;
