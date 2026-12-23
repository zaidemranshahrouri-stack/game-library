const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Game = require("../models/Game");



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
// IMPORTANT: This route must be before /:id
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
// ADD NEW GAME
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
// UPDATE GAME
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid game ID"
      });
    }
    const updatedGame = await Game.findByIdAndUpdate(
      id,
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
// DELETE GAME
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid game ID"
      });
    }
    const deletedGame = await Game.findByIdAndDelete(id);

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