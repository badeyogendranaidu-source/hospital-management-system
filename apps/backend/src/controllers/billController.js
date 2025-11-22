let bills = [
  {
    id: 1,
    patientName: "Rahul",
    items: [
      { desc: "X-Ray", qty: 1, price: 500 },
      { desc: "Medicine", qty: 2, price: 100 }
    ],
    total: 700,
    createdAt: new Date()
  }
];

exports.getBills = (req, res) => {
  res.json(bills);
};

exports.addBill = (req, res) => {
  const { patientName, items } = req.body;

  if (!patientName || !items) {
    return res.status(400).json({ message: "All fields required" });
  }

  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  const newBill = {
    id: bills.length + 1,
    patientName,
    items,
    total,
    createdAt: new Date()
  };

  bills.push(newBill);

  res.json({
    message: "Bill created",
    bill: newBill
  });
};

// ⭐ ADD THIS FUNCTION ⭐
exports.getBillById = (req, res) => {
  const id = parseInt(req.params.id);
  const bill = bills.find((b) => b.id === id);

  if (!bill) {
    return res.status(404).json({ message: "Bill not found" });
  }

  res.json(bill);
};
