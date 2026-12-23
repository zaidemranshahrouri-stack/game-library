const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3100;

// Middleware
app.use(express.json());

// Session & Cookies
app.use(
  session({
    name: "connect.sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
      ttl: 24 * 60 * 60
    }),

    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    }
  })
);

// Import Routes
const gameRoutes = require("./routes/gameRoutes");
const authRoutes = require("./routes/authRoutes");

// Register Routes
app.use("/api/games", gameRoutes);
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).send("Game Library Backend is running!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.status(200).json({
    message: "API TEST WORKS"
  });
});

// Start Server
async function startServer() {
  try {
    if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
      throw new Error("MONGO_URI or SESSION_SECRET is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();