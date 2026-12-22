const express = require("express");
const router = express.Router();
console.log("GAME ROUTES LOADED");
const Game = require("../models/Game");

// GET: Get all games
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

// GET: Get one game by ID
router.get("/:id", async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    return res.status(200).json(game);
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// POST: Add a new game
router.post("/", async (req, res) => {
  try {
    const newGame = new Game(req.body);
    const savedGame = await newGame.save();

    return res.status(201).json(savedGame);
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// PUT: Update a game
router.put("/:id", async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedGame) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

    return res.status(200).json(updatedGame);
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
});

// DELETE: Delete a game
router.delete("/:id", async (req, res) => {
  try {
    const deletedGame = await Game.findByIdAndDelete(req.params.id);

    if (!deletedGame) {
      return res.status(404).json({
        message: "Game not found"
      });
    }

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