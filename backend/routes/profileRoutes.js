const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {
  saveProfile,
  getProfile,
} = require("../controllers/profileController");

router.post(
  "/",
  authMiddleware,
  saveProfile
);

router.get(
  "/",
  authMiddleware,
  getProfile
);

module.exports = router;