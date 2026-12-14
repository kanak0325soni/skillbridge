
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
const profileRoutes = require("./routes/profile");
app.use("/api/profile", profileRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully!"))
  .catch((error) => console.log("MongoDB Error:", error.message));
// Test route
app.get("/api/profile-test", (req, res) => {
  res.json({
    success: true,
    message: "Profile route test working!"
  });
});
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SkillBridge Backend is Running!"
  });
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
