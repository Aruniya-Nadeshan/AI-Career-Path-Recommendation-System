const Assessment = require("../models/Assessment");
const { spawn } = require("child_process");
const path = require("path");

const getRecommendations = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(404).json({
        message: "No assessment found. Please complete the skills assessment form first!",
      });
    }

    console.log("Assessment Found in MongoDB:", assessment._id);

    const cleanSkillsPayload = {
      python: Number(assessment.python || 0),
      java: Number(assessment.java || 0),
      webDevelopment: Number(assessment.webDevelopment || 0),
      machineLearning: Number(assessment.machineLearning || 0),
      networking: Number(assessment.networking || 0),
      uiux: Number(assessment.uiux || 0),
      dataAnalysis: Number(assessment.dataAnalysis || 0),
      problemSolving: Number(assessment.problemSolving || 0),
      cloudComputing: Number(assessment.cloudComputing || 0),
    };

    console.log("Sending Sanitized Data to AI Model:", cleanSkillsPayload);

    const globalPythonPath = "C:\\Users\\Aruniya\\AppData\\Local\\Programs\\Python\\Python314\\python.exe";

    const pythonProcess = spawn(
      globalPythonPath,
      [
        path.join(__dirname, "../../ai-model/predict.py"),
        JSON.stringify(cleanSkillsPayload),
      ]
    );

    let result = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
      console.error("====== PYTHON CRASH LOG ======");
      console.error(data.toString());
      console.error("==============================");
    });

    pythonProcess.on("close", (code) => {
      console.log("Process complete. Code:", code);
      console.log("Raw Prediction Output:", result.trim());

      if (code !== 0 || errorOutput) {
        return res.status(500).json({
          message: "AI Model processing failed. Check backend console logs.",
        });
      }

      res.status(200).json({
        recommendedCareer: result.trim(),
      });
    });

  } catch (error) {
    console.error("Controller Error Handler:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getRecommendations,
};