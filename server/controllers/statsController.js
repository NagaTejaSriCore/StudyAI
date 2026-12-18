
const mongoose = require("mongoose");
const Task = require("../models/Task");

// GET /api/stats
const getDashboardStats = async (req, res, next) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.user.id);

        // Total task count
        const totalTasks = await Task.countDocuments({ userId });

        // Task counts by status
        const statusStats = await Task.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Task counts by priority
        const priorityStats = await Task.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: "$priority",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Subject-wise task breakdown
        const subjectStats = await Task.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: "$subject",
                    totalTasks: { $sum: 1 },
                    completedTasks: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "completed"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            {
                $lookup: {
                    from: "subjects",
                    localField: "_id",
                    foreignField: "_id",
                    as: "subjectDetails"
                }
            },
            { $unwind: "$subjectDetails" },
            {
                $project: {
                    _id: 0,
                    subjectId: "$subjectDetails._id",
                    name: "$subjectDetails.name",
                    color: "$subjectDetails.color",
                    totalTasks: 1,
                    completedTasks: 1
                }
            }
        ]);

        // Weekly progress (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const weeklyProgress = await Task.aggregate([
            {
                $match: {
                    userId,
                    status: "completed",
                    updatedAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$updatedAt"
                        }
                    },
                    completedTasks: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalTasks,
                statusStats,
                priorityStats,
                subjectStats,
                weeklyProgress
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { getDashboardStats };
