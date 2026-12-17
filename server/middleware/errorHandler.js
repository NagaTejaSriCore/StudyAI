
const errorHandler = (err, req, res, next) => {
    console.error("Error:", err.message);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Invalid MongoDB ObjectId
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID format";
    }

    // Duplicate values (for example, an existing email)
    else if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyValue || {})[0];
        message = field
            ? `${field} already exists`
            : "Duplicate value";
    }

    // Resource not found
    else if (
        message === "Task not found" ||
        message === "Student not found"
    ) {
        statusCode = 404;
    }

    // Other client-side errors
    else if (
        message.includes("required") ||
        message.includes("must be") ||
        message.includes("Invalid")
    ) {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;
