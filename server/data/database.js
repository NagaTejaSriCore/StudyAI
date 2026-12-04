
const createDatabase = (initialData = {}) => {

    // Create a private copy of the initial tasks
    let tasks = [...(initialData.tasks ?? [])];

    // Find the highest existing ID
    let nextId = tasks.reduce((maxId, task) => {
        return Math.max(maxId, task.id);
    }, 0) + 1;

    // Add a new task
    const addTask = ({
        title,
        subject,
        priority = "medium",
        status = "pending",
        dueDate = null
    } = {}) => {

        if (!title || !subject) {
            console.log("Title and subject are required");
            return null;
        }

        const newTask = {
            id: nextId++,
            title,
            subject,
            priority,
            status,
            dueDate
        };

        tasks = [...tasks, newTask];

        return { ...newTask };
    };

    // Get a task by ID
    const getTask = (id) => {

        const task = tasks.find(task => task.id === id);

        return task ? { ...task } : null;
    };

    // Update an existing task
    const updateTask = (id, updates = {}) => {

        let taskFound = false;

        tasks = tasks.map(task => {

            if (task.id === id) {

                taskFound = true;

                return {
                    ...task,
                    ...updates,
                    id: task.id
                };
            }

            return task;
        });

        if (!taskFound) {
            console.log("Task not found");
            return null;
        }

        return getTask(id);
    };

    const getAllTasks = ({
        status,
        priority,
        subject,
        sortBy,
        order = "asc",
        limit
    } = {}) => {

        let result = [...tasks];

        // Filter tasks by status
        if (status) {
            result = result.filter(task => task.status === status);
        }

        // Filter tasks by priority
        if (priority) {
            result = result.filter(task => task.priority === priority);
        }

        // Filter tasks by subject
        if (subject) {
            result = result.filter(task => task.subject === subject);
        }

        // Sort tasks
        if (sortBy) {

            const priorityOrder = {
                high: 1,
                medium: 2,
                low: 3
            };

            result = result.sort((a, b) => {

                let comparison = 0;

                if (sortBy === "priority") {
                    comparison =
                        (priorityOrder[a.priority] ?? 99) -
                        (priorityOrder[b.priority] ?? 99);
                } else {
                    const valueA = a[sortBy] ?? "";
                    const valueB = b[sortBy] ?? "";

                    comparison = String(valueA).localeCompare(String(valueB));
                }

                return order === "desc" ? -comparison : comparison;
            });
        }

        // Limit the number of results
        if (limit !== undefined && Number.isFinite(limit) && limit >= 0) {
            result = result.slice(0, limit);
        }

        // Return copies of tasks
        return result.map(task => ({ ...task }));
    };


    const deleteTask = (id) => {

        const taskExists = tasks.some(task => task.id === id);

        if (!taskExists) {
            console.log("Task not found");
            return false;
        }

        tasks = tasks.filter(task => task.id !== id);

        return true;
    };


    const getStats = () => {

        const stats = tasks.reduce((result, task) => {

            // Count tasks by status
            result.byStatus[task.status] =
                (result.byStatus[task.status] || 0) + 1;

            // Count tasks by priority
            result.byPriority[task.priority] =
                (result.byPriority[task.priority] || 0) + 1;

            // Count tasks by subject
            result.bySubject[task.subject] =
                (result.bySubject[task.subject] || 0) + 1;

            return result;

        }, {
            totalTasks: tasks.length,
            byStatus: {},
            byPriority: {},
            bySubject: {}
        });

        const completedTasks = stats.byStatus.completed || 0;

        stats.averageCompletionRate = stats.totalTasks === 0
            ? 0
            : Number(((completedTasks / stats.totalTasks) * 100).toFixed(2));

        stats.mostActiveSubject = Object.entries(stats.bySubject)
            .sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

        delete stats.bySubject;

        return stats;
    };


    // Return database methods
    return {
        addTask,
        getTask,
        updateTask,
        getAllTasks,
        deleteTask,
        getStats
    };
};

module.exports = { createDatabase };
