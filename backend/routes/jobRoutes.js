
const express = require("express");
const router = express.Router();

// Import controller functions
const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

// Create a new job and get all jobs
router.route("/")
  .post(createJob)
  .get(getJobs);

// Get, update, or delete a specific job
router.route("/:id")
  .get(getJobById)
  .put(updateJob)
  .delete(deleteJob);

module.exports = router;
