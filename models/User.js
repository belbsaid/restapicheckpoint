// Import mongoose library
const mongoose = require("mongoose");

// Define the User Schema with specific fields and constraints
const userSchema = new mongoose.Schema(
  {
    // User's first name - required field
    firstName: {
      type: String,
      required: [true, "Please provide a first name"],
      trim: true,
    },
    // User's last name - required field
    lastName: {
      type: String,
      required: [true, "Please provide a last name"],
      trim: true,
    },
    // User's email - required and must be unique
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    // User's age - must be a positive number
    age: {
      type: Number,
      min: [1, "Age must be at least 1"],
      max: [120, "Age cannot exceed 120"],
    },
  },
  // Timestamps automatically add createdAt and updatedAt fields
  { timestamps: true },
);

// Create and export the User model based on the schema
// This model will be used to interact with the users collection in MongoDB
module.exports = mongoose.model("User", userSchema);
