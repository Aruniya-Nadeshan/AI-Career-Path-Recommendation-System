const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // Tells MongoDB to tie this document to a registered account
    },
    python: Number,
    java: Number,
    webDevelopment: Number,
    machineLearning: Number,
    networking: Number,
    uiux: Number,
    dataAnalysis: Number,
    problemSolving: Number,
    cloudComputing: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);