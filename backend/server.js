const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

const gameRoutes = require("./routes/gameRoutes");

app.use(express.json());

app.use("/api/games", gameRoutes);

const PORT = process.env.PORT || 3000;

// Test route
app.get("/", (req, res) => {
  res.send("Game Library Backend is running!");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });