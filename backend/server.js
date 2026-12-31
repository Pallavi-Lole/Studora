const db = require("./config/db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/students", studentRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Studora Backend is Running Successfully!");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Studora server running on port ${PORT}`);
});
