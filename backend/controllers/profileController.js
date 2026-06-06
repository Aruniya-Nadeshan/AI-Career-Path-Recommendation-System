const Profile = require("../models/Profile");

const saveProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {
        userId: req.user.id,
      },
      {
        ...req.body,
        userId: req.user.id,
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      userId: req.user.id,
    });

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveProfile,
  getProfile,
};