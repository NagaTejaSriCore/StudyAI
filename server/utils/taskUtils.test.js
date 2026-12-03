
const {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
} = require("./taskUtils");


// Sample task data
const tasks = [
    {
        id: "task-001",
        title: "Learn JavaScript",
        status: "pending",
        priority: "high",
        dueDate: "2026-12-05"
    },
    {
        id: "task-002",
        title: "Practice React",
        status: "completed",
        priority: "medium",
        dueDate: "2026-12-10"
    },
    {
        id: "task-003",
        title: "Learn Node.js",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-08"
    }
];


// Test 1: Filter tasks
console.log("\n--- Test 1: Filter Tasks ---");

const highPriorityTasks = filterTasks(
    tasks,
    task => task.priority === "high"
);

console.log(highPriorityTasks);


// Test 2: Sort tasks
console.log("\n--- Test 2: Sort Tasks ---");

const sortedTasks = sortTasks(tasks, "title", "asc");

console.log("Ascending order:");
console.log(sortedTasks);

const descendingTasks = sortTasks(tasks, "priority", "desc");

console.log("Descending priority:");
console.log(descendingTasks);


// Test 3: Generate task IDs
console.log("\n--- Test 3: Task ID Generator ---");

const generateId = createTaskIdGenerator();

console.log(generateId());
console.log(generateId());
console.log(generateId());


// Test 4: Task statistics
console.log("\n--- Test 4: Task Statistics ---");

const stats = taskStats(tasks);

console.log(stats);


// Test 5: Format task
console.log("\n--- Test 5: Format Task ---");

const formattedTask = formatTaskForDisplay(tasks[0]);

console.log(formattedTask);


// Test 6: Bonus task logger
console.log("\n--- Test 6: Task Logger ---");

const logger = createTaskLogger();

logger("added", tasks[0]);
logger("updated", tasks[1]);
logger("deleted", tasks[2]);

console.log(logger.getHistory());


// Test 7: Error handling
console.log("\n--- Test 7: Error Handling ---");

try {
    filterTasks("invalid", () => true);
} catch (error) {
    console.log("Filter error handled:", error.message);
}

try {
    sortTasks(tasks, "title", "wrong");
} catch (error) {
    console.log("Sort error handled:", error.message);
}

try {
    taskStats("invalid");
} catch (error) {
    console.log("Statistics error handled:", error.message);
}

try {
    formatTaskForDisplay(null);
} catch (error) {
    console.log("Format error handled:", error.message);
}


