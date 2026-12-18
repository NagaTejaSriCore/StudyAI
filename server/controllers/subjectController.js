
const mongoose = require("mongoose");
const Subject = require("../models/Subject");
const Task = require("../models/Task");

// POST /api/subjects
// Create a new subject
const createSubject = async (req, res, next) => {
    try {
        const { name, description, color } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Subject name is required"
            });
        }

        const subject = await Subject.create({
            name: name.trim(),
            description,
            color,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Subject created successfully",
            data: subject
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Subject already exists"
            });
        }

        next(error);
    }
};

// GET /api/subjects
// Get all subjects belonging to logged-in user
const getSubjects = async (req, res, next) => {
    try {
        const subjects = await Subject.find({
            userId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: subjects.length,
            data: subjects
        });

    } catch (error) {
        next(error);
    }
};

// PUT /api/subjects/:id
// Update a subject
const updateSubject = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subject ID"
            });
        }

        const allowedFields = ["name", "description", "color"];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (
            updates.name !== undefined &&
            (!updates.name.trim() || updates.name.trim().length > 50)
        ) {
            return res.status(400).json({
                success: false,
                message: "Subject name must contain 1-50 characters"
            });
        }

        if (updates.name !== undefined) {
            updates.name = updates.name.trim();
        }

        const subject = await Subject.findOneAndUpdate(
            {
                _id: id,
                userId: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Subject updated successfully",
            data: subject
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Subject already exists"
            });
        }

        next(error);
    }
};

// DELETE /api/subjects/:id
// Delete a subject
const deleteSubject = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid subject ID"
            });
        }

        const subject = await Subject.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!subject) {
            return res.status(404).json({
                success: false,
                message: "Subject not found"
            });
        }

        const relatedTasks = await Task.countDocuments({
            subject: id,
            userId: req.user.id
        });

        if (relatedTasks > 0) {
            return res.status(409).json({
                success: false,
                message: "Cannot delete subject because tasks are linked to it"
            });
        }

        await Subject.deleteOne({
            _id: id,
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Subject deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createSubject,
    getSubjects,
    updateSubject,
    deleteSubject
};
