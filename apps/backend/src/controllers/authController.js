exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  // Dummy login logic (you can connect DB later)
  if (email === "admin@gmail.com" && password === "12345") {
    return res.json({
      message: "Login successful",
      token: "dummy-jwt-token-12345",
    });
  }

  return res.status(401).json({ message: "Invalid credentials" });
};
