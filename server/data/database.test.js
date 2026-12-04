
const sampleData = require("./sampleData");
const { createDatabase } = require("./database");

const db = createDatabase(sampleData);

console.log("Initial task:");
console.log(db.getTask(2));

console.log("\nAdding a task:");

const newTask = db.addTask({
    title: "Learn Arrays",
    subject: "JavaScript",
    priority: "high"
});

console.log(newTask);

console.log("\nUpdating a task:");

console.log(
    db.updateTask(2, {
        status: "completed"
    })
);

console.log("\nGetting updated task:");
console.log(db.getTask(2));

console.log("\nAll Tasks:");
console.log(db.getAllTasks());

console.log("\nPending Tasks:");
console.log(db.getAllTasks({
    status: "pending"
}));

console.log("\nHigh Priority Tasks:");
console.log(db.getAllTasks({
    priority: "high"
}));

console.log("\nTasks sorted by priority:");
console.log(db.getAllTasks({
    sortBy: "priority",
    order: "asc"
}));

console.log("\nFirst two tasks:");
console.log(db.getAllTasks({
    limit: 2
}));

console.log("\nDatabase Statistics:");
console.log(db.getStats());

console.log("\nDeleting task ID 3:");
console.log(db.deleteTask(3));

console.log("\nChecking deleted task:");
console.log(db.getTask(3));
