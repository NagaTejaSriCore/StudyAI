
const student = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    enrolledSubjects: ["JavaScript", "React", "Node.js"],
    createdAt: new Date()
};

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

// Freeze initial sample data
const sampleData = Object.freeze({
    student: Object.freeze({
        ...student,
        enrolledSubjects: Object.freeze([...student.enrolledSubjects])
    }),
    tasks: Object.freeze(
        tasks.map(task => Object.freeze({ ...task }))
    )
});

module.exports = sampleData;
