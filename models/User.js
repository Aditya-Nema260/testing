const mongoose = require("mongoose");
const validator = require("validator");
const userSchema = mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 5,
      maxlength: 25,
    },
    lastName: {
      type: String,
    },
    age: {
      type: String,
      min: 18,
    },
    email: {
      type: String,
      lowercase: true,
      required: true,
      unique: true,
      trim: true,
      validate(val) {
        if (!validator.isEmail(val)) {
          throw new Error("Please enter valid email");
        }
      },
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female"],
    },
    about: {
      type: String,
    },
    skills: {
      type: [String],
    },
    imageUrl: {
      type: String,
      validate(val) {
        if (!validator.isURL(val)) {
          throw new Error("Invalid image URL");
        }
      },
    },
  },
  {
    timestamp: true,
  }
);

module.exports = mongoose.model("User", userSchema);
