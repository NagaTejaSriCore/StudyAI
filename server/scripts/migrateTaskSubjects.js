
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/database");
const Task = require("../models/Task");
const Subject = require("../models/Subject");

const migrateTaskSubjects = async () => {
    try {
        await connectDB();

        // Find tasks whose subject is still stored as a string
        const tasks = await Task.find({
            subject: { $type: "string" }
        }).lean();

        console.log(`Found ${tasks.length} tasks to migrate.`);

        let migratedCount = 0;
        let skippedCount = 0;

        for (const task of tasks) {
            const subjectName = task.subject.trim();

            // Skip invalid subject values
            if (!subjectName || !task.userId) {
                console.log(`Skipping task: ${task._id}`);
                skippedCount++;
                continue;
            }

            if (subjectName.length > 50) {
                console.log(
                    `Skipping task ${task._id}: subject name exceeds 50 characters.`
                );
                skippedCount++;
                continue;
            }

            // Find an existing subject or create one
            const subject = await Subject.findOneAndUpdate(
                {
                    userId: task.userId,
                    name: subjectName
                },
                {
                    $setOnInsert: {
                        userId: task.userId,
                        name: subjectName
                    }
                },
                {
                    new: true,
                    upsert: true,
                    setDefaultsOnInsert: true
                }
            );

            // Update the task using MongoDB's native collection API
            const result = await Task.collection.updateOne(
                {
                    _id: task._id,
                    subject: task.subject
                },
                {
                    $set: {
                        subject: subject._id
                    }
                }
            );

            if (result.modifiedCount === 1) {
                migratedCount++;
            } else {
                console.log(`Task not updated: ${task._id}`);
                skippedCount++;
            }
        }

        console.log("\nMigration completed.");
        console.log(`Migrated tasks: ${migratedCount}`);
        console.log(`Skipped tasks: ${skippedCount}`);

        const remainingTasks = await Task.collection.countDocuments({
            subject: { $type: "string" }
        });

        console.log(`Remaining string subjects: ${remainingTasks}`);

    } catch (error) {
        console.error("Migration failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

migrateTaskSubjects();
