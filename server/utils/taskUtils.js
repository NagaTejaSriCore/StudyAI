
const filterTasks = (tasks, criteria) => {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Tasks must be an array");
    }

    if (typeof criteria !== "function") {
        throw new TypeError("Criteria must be a function");
    }

    return tasks.filter(criteria);
};



const sortTasks = (tasks, key, order = "asc") => {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Tasks must be an array");
    }

    if (typeof key !== "string" || !key.trim()) {
        throw new TypeError("Valid sorting key is required");
    }

    if (!["asc", "desc"].includes(order)) {
        throw new Error("Order must be asc or desc");
    }

    const priorityOrder = {
        low: 1,
        medium: 2,
        high: 3
    };

    const sortedTasks = [...tasks];

    sortedTasks.sort((a, b) => {
        const valueA = a[key];
        const valueB = b[key];

        let result = 0;

        if (key === "priority") {
            result =
                (priorityOrder[String(valueA).toLowerCase()] ?? 0) -
                (priorityOrder[String(valueB).toLowerCase()] ?? 0);
        } else if (key === "dueDate") {
            result =
                new Date(valueA).getTime() -
                new Date(valueB).getTime();
        } else if (
            typeof valueA === "string" &&
            typeof valueB === "string"
        ) {
            result = valueA.localeCompare(valueB);
        } else if (valueA < valueB) {
            result = -1;
        } else if (valueA > valueB) {
            result = 1;
        }

        return order === "asc" ? result : -result;
    });

    return sortedTasks;
};


const createTaskIdGenerator = () => {
    let counter = 0;

    return () => {
        counter++;

        return `task-${String(counter).padStart(3, "0")}`;
    };
};



const taskStats = (tasks) => {
    if (!Array.isArray(tasks)) {
        throw new TypeError("Tasks must be an array");
    }

    const byStatus = {};
    const byPriority = {};

    tasks.forEach(task => {
        if (!task || typeof task !== "object" || Array.isArray(task)) {
            throw new TypeError("Each task must be an object");
        }

        if (task.status) {
            byStatus[task.status] =
                (byStatus[task.status] || 0) + 1;
        }

        if (task.priority) {
            byPriority[task.priority] =
                (byPriority[task.priority] || 0) + 1;
        }
    });

    return { byStatus, byPriority };
};



const formatTaskForDisplay = (task) => {
    if (!task || typeof task !== "object" || Array.isArray(task)) {
        throw new TypeError("A valid task object is required");
    }

    const {
        id = "N/A",
        title = "Untitled",
        status = "Unknown",
        priority = "Unknown",
        dueDate = "Not specified"
    } = task;

    return `Task ID: ${id} | Title: ${title} | Status: ${status} | Priority: ${priority} | Due Date: ${dueDate}`;
};



const createTaskLogger = () => {
    // Private history array
    const history = [];

    const logOperation = (operation, task) => {
        const validOperations = ["added", "deleted", "updated"];

        if (!validOperations.includes(operation)) {
            throw new Error("Invalid task operation");
        }

        if (!task || typeof task !== "object" || Array.isArray(task)) {
            throw new TypeError("A valid task object is required");
        }

        const entry = {
            operation,
            task: { ...task },
            timestamp: new Date().toISOString()
        };

        history.push(entry);

        return entry;
    };

    // Return a copy of operation history
    logOperation.getHistory = () => {
        return history.map(entry => ({
            ...entry,
            task: { ...entry.task }
        }));
    };

    return logOperation;
};



module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
};
