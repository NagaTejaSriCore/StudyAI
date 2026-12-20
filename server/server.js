
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const subjectRoutes = require("./routes/subjectRoutes");

const connectDB = require("./config/database");
const statsRoutes = require("./routes/statsRoutes");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Built-in middleware
// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Built-in middleware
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
app.use("/api/subjects", subjectRoutes);
app.use("/api/stats", statsRoutes);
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

// Centralized error handler
app.use(errorHandler);

// Start server only after MongoDB connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`StudyAI server running on port ${PORT}`);
    });
};

startServer();
