
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Subject name is required"],
            trim: true,
            maxlength: [50, "Subject name cannot exceed 50 characters"]
        },

        description: {
            type: String,
            trim: true,
            default: ""
        },

        color: {
            type: String,
            default: "#6366f1"
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate subject names for the same user
subjectSchema.index(
    { userId: 1, name: 1 },
    { unique: true }
);

const Subject = mongoose.model("Subject", subjectSchema);

module.exports = Subject;
