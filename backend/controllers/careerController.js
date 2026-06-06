const Career = require("../models/Career");

const getCareers = async (req, res) => {
  try {
    const careers = await Career.find();

    res.json(careers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getCareers,
};