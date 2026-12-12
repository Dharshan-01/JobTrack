const jobRoutes = require("./routes/jobRoutes");
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/jobs", jobRoutes);
// Connect database
connectDB();

// Basic API route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "JobTrack API is running!"
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
