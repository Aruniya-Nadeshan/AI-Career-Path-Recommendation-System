const Assessment = require("../models/Assessment");

const saveAssessment = async (req, res) => {
  try {
    console.log("Logged In User saving assessment:", req.user);
    console.log("Received Skill Data:", req.body);

    // Combine the frontend skills with the backend verified User ID
    const assessmentData = {
      ...req.body,
      userId: req.user.id, 
    };

    const assessment = await Assessment.create(assessmentData);
    
    res.status(201).json({
      message: "Assessment saved successfully",
      assessment,
    });
  } catch (error) {
    console.error("Assessment Saving Error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  saveAssessment,
};