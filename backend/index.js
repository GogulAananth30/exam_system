// Import express
const express = require("express");

// Create express app
const app = express();

// Middleware to read JSON
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Server is running successfully");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
