const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());

const gameRoutes = require("./routes/gameRoutes");
const authRoutes = require("./routes/authRoutes");
app.use("/api/games", gameRoutes);
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("Game Library Backend is running!");
});

app.get("/api/test", (req, res) => {
  res.json({ message: "API TEST WORKS" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully!"))
  .catch((error) => console.log("MongoDB connection failed:", error.message));