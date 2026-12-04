
const service = require("./taskService");

const testService = async () => {
    try {
        console.log("----- GET TASK BY ID -----");

        const task = await service.getTaskById(1);
        console.log(task);

        console.log("\n----- CREATE TASK -----");

        const newTask = await service.createTask({
            title: "Learn Promises",
            subject: "JavaScript",
            priority: "high"
        });

        console.log(newTask);

        console.log("\n----- GET DASHBOARD DATA -----");

        const startTime = Date.now();

        const dashboard = await service.getDashboardData(1);

        const endTime = Date.now();

        console.log("Student:", dashboard.student);
        console.log("Tasks:", dashboard.tasks);
        console.log("Statistics:", dashboard.stats);
        console.log("Time taken:", endTime - startTime, "ms");

        console.log("\n----- TEST INVALID TASK -----");

        try {
            await service.createTask({
                title: "",
                subject: "JavaScript"
            });
        } catch (error) {
            console.log("Expected error:", error.message);
        }

        console.log("\n----- TEST MISSING TASK -----");

        try {
            await service.getTaskById(999);
        } catch (error) {
            console.log("Expected error:", error.message);
        }

        console.log("\n----- TEST TIMEOUT -----");

        try {
            await service.fetchWithTimeout(
                new Promise(resolve => setTimeout(resolve, 1000)),
                300
            );
        } catch (error) {
            console.log("Expected error:", error.message);
        }

    } catch (error) {
        console.log("Test failed:", error.message);
    }
};

testService();
