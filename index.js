require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./dbConfig");
const routes = require("./routes");

const server = express();

server.use(cors());
server.use(express.json());

// Serve uploaded images
server.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Application routes
server.use(routes);

const port = 3000;

const startServer = async () => {
  try {
    await connectDB();

    server.listen(port, () => {
      console.log("MongoDB Connected Successfully");
      console.log("Server is running on port", port);
    });
  } catch (error) {
    console.log("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

startServer();
