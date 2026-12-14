
const express = require("express");
const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// GET STUDENT PROFILE
router.get("/", authMiddleware, async (req, res) => {
  try {
    const student = await Student.findById(req.studentId).select("-password");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not fetch profile",
    });
  }
});

// UPDATE STUDENT PROFILE
router.put("/", authMiddleware, async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "college",
      "course",
      "year",
      "bio",
      "level",
      "avail",
      "skillsToTeach",
      "skillsToLearn",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    for (const field of ["name", "college"]) {
      if (
        updates[field] !== undefined &&
        (typeof updates[field] !== "string" || !updates[field].trim())
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${field}`,
        });
      }
    }

    for (const field of ["skillsToTeach", "skillsToLearn"]) {
      if (
        updates[field] !== undefined &&
        (!Array.isArray(updates[field]) ||
          !updates[field].every((skill) => typeof skill === "string"))
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${field}`,
        });
      }
    }

    if (updates.name) updates.name = updates.name.trim();
    if (updates.college) updates.college = updates.college.trim();

    const student = await Student.findByIdAndUpdate(
      req.studentId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-password");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.json({
      success: true,
      message: "Profile updated successfully!",
      student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Profile update failed",
    });
  }
});

module.exports = router;
