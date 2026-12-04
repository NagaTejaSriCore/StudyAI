
const sampleData = require("../data/sampleData");

const {
    transformTask,
    transformTasks,
    transformStudent,
    transformStats
} = require("./transforms");

console.log("----- SINGLE TASK -----");

console.log(transformTask(sampleData.tasks[0]));

console.log("----- ALL TASKS -----");

console.log(transformTasks(sampleData.tasks));

console.log("----- STUDENT DETAILS -----");

console.log(
    transformStudent({
        student: sampleData.student,
        tasks: sampleData.tasks
    })
);

console.log("----- TASK STATISTICS -----");

const stats = {
    totalTasks: 5,
    byStatus: {
        completed: 2,
        pending: 1,
        inprogress: 2
    },
    byPriority: {
        high: 2,
        medium: 2,
        low: 1
    },
    averageCompletionRate: 40,
    mostActiveSubject: "JavaScript"
};

console.log(transformStats(stats));
