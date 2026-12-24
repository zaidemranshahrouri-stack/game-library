const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Game = require("../models/Game");
const authMiddleware = require("../middleware/authMiddleware");

// GET ALL GAMES
router.get("/", async (req, res) => {
  try {
    const games = await Game.find();

    return res.status(200).json(games);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});

// SEARCH GAMES BY NAME
router.get("/search", async (req, res) => {
  try {
    const name = req.query.name;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Please provide a game name"
      });
    }

    const games = await Game.find({
      name: {
        $regex: name.trim(),
        $options: "i"
      }
    });

    return res.status(200).json(games);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});

// GET ONE GAME BY ID
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid game ID"
      });
    }

    const game = await Game.findById(id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    return res.status(200).json(game);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});

// ADD NEW GAME - LOGIN REQUIRED
router.post("/", authMiddleware, async (req, res) => {
  try {
    const newGame = new Game({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      platform: req.body.platform,
      image: req.body.image,
      owner: req.session.userId
    });

    const savedGame = await newGame.save();

    return res.status(201).json(savedGame);
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// UPDATE GAME - OWNER ONLY
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid game ID"
      });
    }

    const game = await Game.findById(id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    if (game.owner.toString() !== req.session.userId) {
      return res.status(403).json({
        message: "You are not allowed to update this game"
      });
    }

    const updates = {
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      platform: req.body.platform,
      image: req.body.image
    };

    Object.keys(updates).forEach((key) => {
      if (updates[key] === undefined) {
        delete updates[key];
      }
    });

    const updatedGame = await Game.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    return res.status(200).json(updatedGame);
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// DELETE GAME - OWNER ONLY
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid game ID"
      });
    }

    const game = await Game.findById(id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    if (game.owner.toString() !== req.session.userId) {
      return res.status(403).json({
        message: "You are not allowed to delete this game"
      });
    }

    await Game.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Game deleted successfully"
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;