let rooms = [
  { id: 1, name: "Room 101", type: "Single", status: "available" }
];

// GET all rooms
exports.getRooms = (req, res) => {
  res.json(rooms);
};

// ADD a new room
exports.addRoom = (req, res) => {
  console.log("REQ BODY RECEIVED:", req.body);

  const { name, type, status } = req.body;

  if (!name || !type || !status) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newRoom = {
    id: rooms.length + 1,
    name,
    type,
    status,
  };

  rooms.push(newRoom);

  res.json({
    message: "Room added",
    room: newRoom,
  });
};
