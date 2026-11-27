// config/db.js
// Connects to MongoDB using Mongoose

const mongoose = require("mongoose");

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    throw error;
  }
}

module.exports = connectDB;

