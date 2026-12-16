
const { createDatabase } = require("../data/database");
const sampleData = require("../data/sampleData");

const db = createDatabase(sampleData);

// Simulate a network or database delay
const simulateDelay = () => {
    const delay = Math.floor(Math.random() * 301) + 200;
    return new Promise(resolve => setTimeout(resolve, delay));
};

// Reject an operation if it takes too long
const fetchWithTimeout = async (promise, timeout = 5000) => {
    let timeoutId;

    try {
        return await Promise.race([
            promise,
            new Promise((_, reject) => {
                timeoutId = setTimeout(() => {
                    reject(new Error("Operation timed out"));
                }, timeout);
            })
        ]);
    } finally {
        clearTimeout(timeoutId);
    }
};

// Get all tasks belonging to the authenticated user
const getAllTasks = (filters = {}, userId) => {
    if (userId === undefined || userId === null) {
        throw new Error("Authenticated user ID is required");
    }

    return db.getAllTasks({
        ...filters,
        userId
    });
};

// Get a task by ID, checking ownership
const getTaskById = async (id, userId) => {
    if (id === undefined || id === null) {
        throw new Error("Task ID is required");
    }

    if (userId === undefined || userId === null) {
        throw new Error("Authenticated user ID is required");
    }

    await simulateDelay();

    const task = db.getTask(Number(id), userId);

    if (!task) {
        throw new Error("Task not found");
    }

    return task;
};

// Create a task for the authenticated user
const createTask = async (taskData = {}, userId) => {
    if (userId === undefined || userId === null) {
        throw new Error("Authenticated user ID is required");
    }

    const {
        title,
        subject,
        priority = "medium",
        status = "pending",
        dueDate = null
    } = taskData ?? {};

    if (typeof title !== "string" || !title.trim()) {
        throw new Error("Task title is required");
    }

    if (typeof subject !== "string" || !subject.trim()) {
        throw new Error("Task subject is required");
    }

    if (!["high", "medium", "low"].includes(priority)) {
        throw new Error("Priority must be high, medium, or low");
    }

    if (!["pending", "completed", "in-progress"].includes(status)) {
        throw new Error("Status must be pending, completed, or in-progress");
    }

    await simulateDelay();

    return db.addTask({
        title: title.trim(),
        subject: subject.trim(),
        priority,
        status,
        dueDate,
        userId
    });
};

// Update a task only if it belongs to the authenticated user
const updateTask = async (id, updates = {}, userId) => {
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        throw new Error("Invalid task ID");
    }

    if (userId === undefined || userId === null) {
        throw new Error("Authenticated user ID is required");
    }

    const existingTask = db.getTask(taskId, userId);

    if (!existingTask) {
        throw new Error("Task not found");
    }

    const allowedFields = ["title", "subject", "status", "priority", "dueDate"];

    const invalidFields = Object.keys(updates).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        throw new Error(`Invalid fields: ${invalidFields.join(", ")}`);
    }

    const updatedData = { ...updates };

    if (updatedData.title !== undefined) {
        if (typeof updatedData.title !== "string" || !updatedData.title.trim()) {
            throw new Error("Task title is required");
        }
        updatedData.title = updatedData.title.trim();
    }

    if (updatedData.subject !== undefined) {
        if (typeof updatedData.subject !== "string" || !updatedData.subject.trim()) {
            throw new Error("Task subject is required");
        }
        updatedData.subject = updatedData.subject.trim();
    }

    if (
        updatedData.status !== undefined &&
        !["pending", "completed", "in-progress"].includes(updatedData.status)
    ) {
        throw new Error("Invalid task status");
    }

    if (
        updatedData.priority !== undefined &&
        !["high", "medium", "low"].includes(updatedData.priority)
    ) {
        throw new Error("Invalid task priority");
    }

    return db.updateTask(taskId, updatedData, userId);
};

// Delete a task only if it belongs to the authenticated user
const deleteTask = async (id, userId) => {
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        throw new Error("Invalid task ID");
    }

    if (userId === undefined || userId === null) {
        throw new Error("Authenticated user ID is required");
    }

    const deleted = db.deleteTask(taskId, userId);

    if (!deleted) {
        throw new Error("Task not found");
    }

    return true;
};

// Existing dashboard functionality
const getDashboardData = async (studentId) => {
    if (studentId === undefined || studentId === null) {
        throw new Error("Student ID is required");
    }

    const student = sampleData.student;

    if (!student || student.id !== Number(studentId)) {
        throw new Error("Student not found");
    }

    const tasks = db.getAllTasks();
    const stats = db.getStats();

    return {
        student: { ...student },
        tasks,
        stats
    };
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getDashboardData,
    fetchWithTimeout
};
