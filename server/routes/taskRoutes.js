
const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");
const validateTask = require("../middleware/validateTask");

// GET all tasks (supports filters and sorting)
router.get("/", taskController.getAllTasks);

// GET one task by ID
router.get("/:id", taskController.getTaskById);

// CREATE a task
router.post("/", validateTask, taskController.createTask);

// UPDATE a task
router.put("/:id", taskController.updateTask);

// DELETE a task
router.delete("/:id", taskController.deleteTask);

module.exports = router;
