// Load environment variables from .env file
require("dotenv").config({ path: "./config/.env" });

// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// ==================== DATABASE CONNECTION ====================
// Connect to MongoDB using Mongoose
const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from environment variables
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✓ MongoDB Connected Successfully");
  } catch (error) {
    console.error("✗ MongoDB Connection Error:", error.message);
    // Exit process if database connection fails
    process.exit(1);
  }
};

// ==================== ROUTES ====================

// GET Route: Retrieve all users from the database
app.get("/api/users", async (req, res) => {
  try {
    // Fetch all users from the database using Mongoose
    const users = await User.find();

    // If no users found, return appropriate message
    if (users.length === 0) {
      return res.status(200).json({
        message: "No users found",
        data: [],
      });
    }

    // Return successful response with all users
    res.status(200).json({
      message: "Users retrieved successfully",
      count: users.length,
      data: users,
    });
  } catch (error) {
    // Handle any errors that occur during the request
    res.status(500).json({
      message: "Error retrieving users",
      error: error.message,
    });
  }
});

// POST Route: Create a new user and add to database
app.post("/api/users", async (req, res) => {
  try {
    // Extract user data from request body
    const { firstName, lastName, email, age } = req.body;

    // Validate that all required fields are provided
    if (!firstName || !lastName || !email) {
      return res.status(400).json({
        message:
          "Please provide all required fields (firstName, lastName, email)",
      });
    }

    // Check if email already exists in the database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    // Create a new user document using Mongoose
    const newUser = new User({
      firstName,
      lastName,
      email,
      age,
    });

    // Save the new user to the database
    const savedUser = await newUser.save();

    // Return success response with the created user
    res.status(201).json({
      message: "User created successfully",
      data: savedUser,
    });
  } catch (error) {
    // Handle validation errors and other errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation error",
        error: error.message,
      });
    }

    res.status(500).json({
      message: "Error creating user",
      error: error.message,
    });
  }
});

// PUT Route: Update an existing user by ID
app.put("/api/users/:id", async (req, res) => {
  try {
    // Extract user ID from URL parameters
    const { id } = req.params;

    // Validate that the provided ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID format",
      });
    }

    // Extract fields to update from request body
    const { firstName, lastName, email, age } = req.body;

    // Check if at least one field is provided for update
    if (!firstName && !lastName && !email && age === undefined) {
      return res.status(400).json({
        message: "Please provide at least one field to update",
      });
    }

    // Prepare update object with only provided fields
    const updateData = {};
    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (email) updateData.email = email;
    if (age !== undefined) updateData.age = age;

    // Find user by ID and update with new data
    // { new: true } returns the updated document instead of the original
    const updatedUser = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    // If user not found, return 404 error
    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Return success response with the updated user
    res.status(200).json({
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Validation error",
        error: error.message,
      });
    }

    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
});

// DELETE Route: Remove a user by ID from the database
app.delete("/api/users/:id", async (req, res) => {
  try {
    // Extract user ID from URL parameters
    const { id } = req.params;

    // Validate that the provided ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user ID format",
      });
    }

    // Find user by ID and delete from database
    const deletedUser = await User.findByIdAndDelete(id);

    // If user not found, return 404 error
    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Return success response with the deleted user information
    res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting user",
      error: error.message,
    });
  }
});

// ==================== SERVER STARTUP ====================
// Define the port from environment variables or use default 5000
const PORT = process.env.PORT || 5000;

// Connect to database and start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✓ Server is running on port ${PORT}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV}`);
  });
});
