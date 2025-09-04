require("dotenv").config(); // Load environment variables
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB locally");

    // Start the server only if the database connection is successful
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    // Exit the process if the database connection fails
    process.exit(1); 
  });

// Routes
const authRoutes = require("./routes/auth");
const movieRoutes = require("./routes/movies");

app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
