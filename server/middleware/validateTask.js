
const validStatuses = ["pending", "completed", "in-progress"];
const validPriorities = ["high", "medium", "low"];

const validateTask = (req, res, next) => {
    const { title, subject, status, priority, dueDate } = req.body;

    const errors = [];

    // Title validation
    if (typeof title !== "string" || !title.trim()) {
        errors.push("Task title is required");
    }

    // Subject validation
    if (typeof subject !== "string" || !subject.trim()) {
        errors.push("Task subject is required");
    }

    // Status validation
    if (status !== undefined && !validStatuses.includes(status)) {
        errors.push("Status must be pending, completed, or in-progress");
    }

    // Priority validation
    if (priority !== undefined && !validPriorities.includes(priority)) {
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

    next();
};

module.exports = validateTask;
