import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
    {
        _id: String,
        title: { type: String, required: true },
        course: { type: String, required: true, ref: "CourseModel" },
        subtitle: { type: String, default: "Multiple Modules" },
        notAvailable: { type: String, required: true },
        due: { type: String, required: true },
        points: { type: Number, required: true, default: 100 },
        description: { type: String, default: "" },
        instructions: { type: String, default: "" },
        attachments: [{ type: String }],
        submissions: [{ type: String }],
        createdAt: { type: Date, default: Date.now },
        updatedAt: { type: Date, default: Date.now }
    },
    { 
        collection: "assignments",
        timestamps: true 
    }
);

export default assignmentSchema;
