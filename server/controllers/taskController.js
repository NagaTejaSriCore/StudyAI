
const mongoose = require("mongoose");
const Task = require("../models/Task");
const Subject = require("../models/Subject");

// Check whether a subject belongs to the logged-in user
const validateSubject = async (subjectId, userId) => {
    if (!mongoose.Types.ObjectId.isValid(subjectId)) {
        return false;
    }

    const subject = await Subject.findOne({
        _id: subjectId,
        userId
    });

    return Boolean(subject);
};

// GET /api/tasks
const getAllTasks = async (req, res, next) => {
    try {
        const {
            status,
            priority,
            subject,
            search,
            startDate,
            endDate,
            sortBy = "dueDate",
            order = "asc",
            page = 1,
            limit = 10
        } = req.query;

        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

        const filter = {
            userId: req.user.id
        };

        if (status) filter.status = status.toLowerCase();
        if (priority) filter.priority = priority.toLowerCase();

        // Filter by subject ID
        if (subject) {
            const isValidSubject = await validateSubject(subject, req.user.id);

            if (!isValidSubject) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid subject or subject does not belong to you"
                });
            }

            filter.subject = subject;
        }

        // Search task title and subject name
        if (search && search.trim()) {
            const searchRegex = new RegExp(
                search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                "i"
            );

            const matchingSubjects = await Subject.find({
                userId: req.user.id,
                name: searchRegex
            }).select("_id");

            const subjectIds = matchingSubjects.map(item => item._id);

            filter.$or = [
                { title: searchRegex },
                { subject: { $in: subjectIds } }
            ];
        }

        // Filter by due date range
        if (startDate || endDate) {
            const dateFilter = {};

            if (startDate) {
                const start = new Date(startDate);

                if (isNaN(start.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid start date"
                    });
                }

                start.setHours(0, 0, 0, 0);
                dateFilter.$gte = start;
            }

            if (endDate) {
                const end = new Date(endDate);

                if (isNaN(end.getTime())) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid end date"
                    });
                }

                end.setHours(23, 59, 59, 999);
                dateFilter.$lte = end;
            }

            if (
                dateFilter.$gte &&
                dateFilter.$lte &&
                dateFilter.$gte > dateFilter.$lte
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Start date cannot be after end date"
                });
            }

            filter.dueDate = dateFilter;
        }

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
            .populate("subject", "name description color")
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
        }).populate("subject", "name description color");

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
        const { subject } = req.body;

        const isValidSubject = await validateSubject(
            subject,
            req.user.id
        );

        if (!isValidSubject) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid subject"
            });
        }

        const task = await Task.create({
            ...req.body,
            userId: req.user.id
        });

        await task.populate("subject", "name description color");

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

        // Validate new subject ownership
        if (updates.subject !== undefined) {
            const isValidSubject = await validateSubject(
                updates.subject,
                req.user.id
            );

            if (!isValidSubject) {
                return res.status(400).json({
                    success: false,
                    message: "Please select a valid subject"
                });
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
        ).populate("subject", "name description color");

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
