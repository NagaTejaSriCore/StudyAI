const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Built-in middleware
app.use(cors());
app.use(express.json());

// Custom request logger
app.use(logger);


// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "StudyAI server is running successfully"
    });
});
// Authentication API routes
app.use("/api/auth", authRoutes);

// Task API routes
app.use("/api/tasks", taskRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Centralized error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`StudyAI server running on port ${PORT}`);
});
