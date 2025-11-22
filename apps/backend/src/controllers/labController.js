let labTests = [
  {
    id: 1,
    testName: "Blood Test",
    patientName: "Rahul",
    status: "completed",
    date: new Date()
  }
];

exports.getLabTests = (req, res) => {
  res.json(labTests);
};

exports.addLabTest = (req, res) => {
  const { testName, patientName, status } = req.body;

  if (!testName || !patientName || !status) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newTest = {
    id: labTests.length + 1,
    testName,
    patientName,
    status,
    date: new Date()
  };

  labTests.push(newTest);

  res.json({
    message: "Lab test created",
    test: newTest
  });
};
