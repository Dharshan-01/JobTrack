
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    salary: {
      type: Number,
      min: 0,
      default: 0
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },

    // Date when the user applied
    appliedDate: {
      type: Date,
      default: Date.now
    },

    // Scheduled date for the next interview round
    nextRoundDate: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
