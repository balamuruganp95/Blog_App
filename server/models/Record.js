const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [1, "Age must be at least 1"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Record", recordSchema);
