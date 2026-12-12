
const Job = require("../models/Job");

// ==========================================
// 1. CREATE A NEW JOB
// POST /api/jobs
// ==========================================

const createJob = async (req, res) => {
  try {
    const {
      company,
      role,
      location,
      salary,
      status,
      appliedDate,
      nextRoundDate,
      notes
    } = req.body;

    const newJob = await Job.create({
      company,
      role,
      location,
      salary,
      status,
      appliedDate,
      nextRoundDate,
      notes
    });

    res.status(201).json({
      success: true,
      message: "Job application created successfully",
      data: newJob
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 2. GET ALL JOBS
// GET /api/jobs
// ==========================================

const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 3. GET A SINGLE JOB
// GET /api/jobs/:id
// ==========================================

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job application not found"
      });
    }

    res.status(200).json({
      success: true,
      data: job
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 4. UPDATE A JOB
// PUT /api/jobs/:id
// ==========================================

const updateJob = async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedJob) {
      return res.status(404).json({
        success: false,
        message: "Job application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application updated successfully",
      data: updatedJob
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// 5. DELETE A JOB
// DELETE /api/jobs/:id
// ==========================================

const deleteJob = async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({
        success: false,
        message: "Job application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// Export all controller functions

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
};
