
const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");
const validateTask = require("../middleware/validateTask");
const protect = require("../middleware/auth");

// All task routes require authentication
router.use(protect);

// GET all tasks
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
