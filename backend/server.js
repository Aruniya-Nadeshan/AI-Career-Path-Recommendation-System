require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const careerRoutes = require("./routes/careerRoutes");
const recommendationRoutes =
  require("./routes/recommendationRoutes");
const profileRoutes =
  require("./routes/profileRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/careers", careerRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/profile",profileRoutes);
app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("Career Path Recommendation API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});