
const mongoose = require("mongoose");
const Task = require("../models/Task");

// GET /api/tasks
const getAllTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            sortBy = "dueDate",
            order = "asc",
            page = 1,
            limit = 10
        } = req.query;

        // Pagination validation
        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const pageSize = Math.min(
            100,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        // Build filters
        const filter = {
            userId: req.user.id
        };

        if (status) filter.status = status.toLowerCase();
        if (priority) filter.priority = priority.toLowerCase();

        // Sorting
        const allowedSortFields = [
            "title",
            "dueDate",
            "createdAt",
            "priority",
            "status"
        ];

        const sortField = allowedSortFields.includes(sortBy)
            ? sortBy
            : "dueDate";

        const sortOrder = order.toLowerCase() === "desc" ? -1 : 1;

        const totalTasks = await Task.countDocuments(filter);

        const tasks = await Task.find(filter)
            .sort({ [sortField]: sortOrder })
            .skip((currentPage - 1) * pageSize)
            .limit(pageSize);

        const totalPages = Math.ceil(totalTasks / pageSize);

        res.status(200).json({
            success: true,
            count: tasks.length,
            pagination: {
                currentPage,
                pageSize,
                totalTasks,
                totalPages,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1
            },
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// POST /api/tasks
const createTask = async (req, res, next) => {
    try {
        const task = await Task.create({
            ...req.body,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const allowedFields = [
            "title",
            "subject",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
