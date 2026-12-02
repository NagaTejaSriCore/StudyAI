// Student data
const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date()
};

// Tasks data
const tasks = [
    {
        id: 1,
        title: "Complete JavaScript Basics",
        subject: "JavaScript",
        status: "completed",
        priority: "high",
        dueDate: "2026-11-25"
    },
    {
        id: 2,
        title: "Learn React Components",
        subject: "React",
        status: "pending",
        priority: "high",
        dueDate: "2026-12-05"
    },
    {
        id: 3,
        title: "Practice Node.js",
        subject: "Node.js",
        status: "in-progress",
        priority: "medium",
        dueDate: "2026-12-03"
    },
    {
        id: 4,
        title: "Complete JavaScript Functions",
        subject: "JavaScript",
        status: "completed",
        priority: "low",
        dueDate: "2026-11-28"
    },
    {
        id: 5,
        title: "Build React Project",
        subject: "React",
        status: "pending",
        priority: "medium",
        dueDate: "2026-12-10"
    }
];

// Function to filter tasks based on status
function getTasksByStatus(tasks, status) {

    const filteredTasks = tasks.filter(function(task) {

        return task.status === status;

    });

    return filteredTasks;
}

// Function to generate student summary
function getStudentSummary(student, tasks) {

    const totalTasks = tasks.length;

    const pending = getTasksByStatus(tasks, "pending").length;

    const completed = getTasksByStatus(tasks, "completed").length;

    const inProgress = getTasksByStatus(tasks, "in-progress").length;

    // Convert enrolled subjects array into a string
    const subjects = student.enrolledSubjects.join(", ");

    // Return formatted student summary
    return `Student: ${student.name} (${student.email})
Enrolled in: ${subjects}
Total Tasks: ${totalTasks} | Pending: ${pending} | Completed: ${completed} | In-Progress: ${inProgress}`;
}

// Function to get overdue tasks
function getOverdueTasks(tasks) {

    const today = new Date();

    const overdueTasks = tasks.filter(function(task) {

        const dueDate = new Date(task.dueDate);

        return dueDate < today && task.status !== "completed";

    });

    return overdueTasks;
}
// Testing getTasksByStatus()
console.log("Pending Tasks:");
console.log(getTasksByStatus(tasks, "pending"));

// Testing getStudentSummary()
console.log("\nStudent Summary:");
console.log(getStudentSummary(student, tasks));

// Testing getOverdueTasks()
console.log("\nOverdue Tasks:");
console.log(getOverdueTasks(tasks));