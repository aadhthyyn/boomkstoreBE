
const mongoose = require("mongoose");

async function connectToDatabase() {
  const mongoUri = process.env.connectionString;

  if (!mongoUri) {
    throw new Error("Missing MongoDB connection string in .env");
  }

  await mongoose.connect(mongoUri);

  console.log("MongoDB connected successfully");
}

module.exports = connectToDatabase;
