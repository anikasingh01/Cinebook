const express = require("express");
const router = express.Router();
const Movie = require("../models/Movie");
const authenticate = require("../middleware/auth");

// POST /api/movies
// Create a new movie
router.post("/", authenticate, async (req, res) => {
  try {
    const movie = new Movie({
      userId: req.userId,
      title: req.body.title,
      description: req.body.description,
      // Add any other fields you have in your Movie model
    });
    await movie.save();
    res.status(201).json({ message: "Movie saved!", movie });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save movie" });
  }
});

// GET /api/movies
// Fetch all movies for the authenticated user
router.get("/", authenticate, async (req, res) => {
  try {
    const movies = await Movie.find({ userId: req.userId });
    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

module.exports = router;