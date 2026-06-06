const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  saveAssessment,
} = require("../controllers/assessmentController");

router.post(
  "/",
  authMiddleware,
  saveAssessment
);

module.exports = router;