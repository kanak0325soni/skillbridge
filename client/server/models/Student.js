
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    college: {
      type: String,
      required: true,
    },
        course: {
      type: String,
      default: "B.Tech CSE",
    },

    year: {
      type: String,
      default: "2nd",
    },

    bio: {
      type: String,
      default: "",
    },

    level: {
      type: String,
      default: "Beginner",
    },

    avail: {
      type: String,
      default: "Weekends",
    },

    skillsToTeach: {
      type: [String],
      default: [],
    },

    skillsToLearn: {
      type: [String],
      default: [],
    },

    credits: {
      type: Number,
      default: 10,
      min: 0,
    },
  },
  { timestamps: true }
);

// Securely hash password before saving
studentSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

module.exports = mongoose.model("Student", studentSchema);
