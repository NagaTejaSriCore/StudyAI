
const errorHandler = (err, req, res, next) => {
    console.error("Error:", err.message);

    let statusCode = err.statusCode || 500;

    if (err.message === "Task not found" ||
        err.message === "Student not found") {
        statusCode = 404;
    } else if (
        err.message.includes("required") ||
        err.message.includes("must be") ||
        err.message.includes("Invalid")
    ) {
        statusCode = 400;
    }

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorHandler;
