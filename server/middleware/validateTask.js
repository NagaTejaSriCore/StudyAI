
const mongoose = require("mongoose");

const validStatuses = ["pending", "completed", "in-progress"];
const validPriorities = ["high", "medium", "low"];

const validateTask = (req, res, next) => {
    const { title, subject, status, priority, dueDate } = req.body;

    const errors = [];

    // Title validation
    if (typeof title !== "string" || !title.trim()) {
        errors.push("Task title is required");
    } else if (title.trim().length > 100) {
        errors.push("Title cannot exceed 100 characters");
    }

    // Subject ObjectId validation
    if (
        typeof subject !== "string" ||
        !mongoose.Types.ObjectId.isValid(subject) ||
        !/^[0-9a-fA-F]{24}$/.test(subject)
    ) {
        errors.push("A valid subject ID is required");
    }

    // Status validation
    if (
        status !== undefined &&
        !validStatuses.includes(
            typeof status === "string" ? status.toLowerCase() : status
        )
    ) {
        errors.push("Status must be pending, completed, or in-progress");
    }

    // Priority validation
    if (
        priority !== undefined &&
        !validPriorities.includes(
            typeof priority === "string" ? priority.toLowerCase() : priority
        )
    ) {
        errors.push("Priority must be high, medium, or low");
    }

    // Due date validation
    if (
        dueDate !== undefined &&
        dueDate !== null &&
        Number.isNaN(Date.parse(dueDate))
    ) {
        errors.push("Due date must be a valid date");
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    // Normalize values before saving
    if (typeof status === "string") {
        req.body.status = status.toLowerCase();
    }

    if (typeof priority === "string") {
        req.body.priority = priority.toLowerCase();
    }

    next();
};

module.exports = validateTask;
