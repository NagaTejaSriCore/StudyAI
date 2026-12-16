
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
        dueDate = null,
        userId
    } = {}) => {

        if (!title || !subject || userId === undefined || userId === null) {
            console.log("Title, subject, and user ID are required");
            return null;
        }

        const newTask = {
            id: nextId++,
            title,
            subject,
            priority,
            status,
            dueDate,
            userId
        };

        tasks = [...tasks, newTask];

        return { ...newTask };
    };

    // Get a task only if it belongs to the user
    const getTask = (id, userId) => {

        const task = tasks.find(
            task => task.id === id && task.userId === userId
        );

        return task ? { ...task } : null;
    };

    // Update a task only if it belongs to the user
    const updateTask = (id, updates = {}, userId) => {

        const existingTask = tasks.find(
            task => task.id === id && task.userId === userId
        );

        if (!existingTask) {
            return null;
        }

        tasks = tasks.map(task => {

            if (task.id === id && task.userId === userId) {

                return {
                    ...task,
                    ...updates,
                    id: task.id,
                    userId: task.userId
                };
            }

            return task;
        });

        return getTask(id, userId);
    };

    // Get tasks belonging to a specific user
    const getAllTasks = ({
        status,
        priority,
        subject,
        sortBy,
        order = "asc",
        limit,
        userId
    } = {}) => {

        let result = [...tasks];

        // Filter by authenticated user
        if (userId !== undefined && userId !== null) {
            result = result.filter(task => task.userId === userId);
        }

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

    // Delete a task only if it belongs to the user
    const deleteTask = (id, userId) => {

        const taskExists = tasks.some(
            task => task.id === id && task.userId === userId
        );

        if (!taskExists) {
            return false;
        }

        tasks = tasks.filter(
            task => !(task.id === id && task.userId === userId)
        );

        return true;
    };

    // Calculate task statistics
    const getStats = (userId) => {

        const userTasks = userId === undefined || userId === null
            ? tasks
            : tasks.filter(task => task.userId === userId);

        const stats = userTasks.reduce((result, task) => {

            result.byStatus[task.status] =
                (result.byStatus[task.status] || 0) + 1;

            result.byPriority[task.priority] =
                (result.byPriority[task.priority] || 0) + 1;

            result.bySubject[task.subject] =
                (result.bySubject[task.subject] || 0) + 1;

            return result;

        }, {
            totalTasks: userTasks.length,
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
