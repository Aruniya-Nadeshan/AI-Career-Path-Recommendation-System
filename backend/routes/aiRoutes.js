const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");

router.post("/predict", (req, res) => {
  const skills = req.body;

  const python = spawn("python", [
    "ai-model/predict_api.py",
    JSON.stringify(skills),
  ]);

  python.stdout.on("data", (data) => {
    const result = data.toString();
    res.json({ career: result.trim() });
  });

  python.stderr.on("data", (data) => {
    console.log("Error:", data.toString());
  });
});

module.exports = router;