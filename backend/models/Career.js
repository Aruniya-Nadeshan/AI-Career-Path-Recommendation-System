const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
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
});

module.exports = mongoose.model("Career", careerSchema);