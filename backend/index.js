 
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows us to parse JSON in requests

// Basic Route
app.get("/", (req, res) => {
  res.json({ message: "SkillHat Backend is working" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});