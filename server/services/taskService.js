
const { createDatabase } = require("../data/database");
const sampleData = require("../data/sampleData");

// Create one database instance for the service
const db = createDatabase(sampleData);

// Simulate a network or database delay between 200 and 500 ms
const simulateDelay = () => {
    const delay = Math.floor(Math.random() * 301) + 200;

    return new Promise(resolve => setTimeout(resolve, delay));
};

// 1. Get a task by ID
const getTaskById = async (id) => {
    try {
        if (id === undefined || id === null) {
            throw new Error("Task ID is required");
        }

        await simulateDelay();

        const task = db.getTask(id);

        if (!task) {
            throw new Error("Task not found");
        }

        return task;

    } catch (error) {
        throw error;
    }
};

// 2. Create a new task
const createTask = async (taskData = {}) => {
    try {
        const { title, subject, priority = "medium",
            status = "pending", dueDate = null } = taskData ?? {};

        // Validate before starting the asynchronous operation
        if (typeof title !== "string" || !title.trim()) {
            throw new Error("Task title is required");
        }

        if (typeof subject !== "string" || !subject.trim()) {
            throw new Error("Task subject is required");
        }

        if (!["high", "medium", "low"].includes(priority)) {
            throw new Error("Priority must be high, medium, or low");
        }

        await simulateDelay();

        const newTask = db.addTask({
            title: title.trim(),
            subject: subject.trim(),
            priority,
            status,
            dueDate
        });

        if (!newTask) {
            throw new Error("Unable to create task");
        }

        return newTask;

    } catch (error) {
        throw error;
    }
};

// 3. Get dashboard data
const getDashboardData = async (studentId) => {
    try {
        if (studentId === undefined || studentId === null) {
            throw new Error("Student ID is required");
        }

        // Fetch student, tasks, and stats simultaneously
        const [student, tasks, stats] = await Promise.all([

            (async () => {
                await simulateDelay();

                const student = sampleData.student;

                if (!student || student.id !== studentId) {
                    throw new Error("Student not found");
                }

                return { ...student };
            })(),

            (async () => {
                await simulateDelay();
                return db.getAllTasks();
            })(),

            (async () => {
                await simulateDelay();
                return db.getStats();
            })()

        ]);

        return {
            student,
            tasks,
            stats
        };

    } catch (error) {
        throw new Error(`Dashboard loading failed: ${error.message}`);
    }
};

// 4. Bonus: Add a timeout to an asynchronous operation
const fetchWithTimeout = async (promise, ms) => {
    let timeoutId;

    try {
        if (!Number.isFinite(ms) || ms <= 0) {
            throw new Error("Timeout must be a positive number");
        }

        const timeoutPromise = new Promise((resolve, reject) => {
            timeoutId = setTimeout(() => {
                reject(new Error(`Operation timed out after ${ms}ms`));
            }, ms);
        });

        return await Promise.race([
            promise,
            timeoutPromise
        ]);

    } finally {
        clearTimeout(timeoutId);
    }
};

// Export service functions
module.exports = {
    getTaskById,
    createTask,
    getDashboardData,
    fetchWithTimeout
};
