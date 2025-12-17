import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({

    // BASIC INFO
    title: { type: String, required: true },
    description: { type: String },

    status: {
        type: String,
        enum: ["OPEN", "IN_PROGRESS", "COMPLETED"],
        default: "OPEN"
    },

    priority: {
        type: String,
        enum: ["HIGH", "MEDIUM", "LOW"],
        default: "MEDIUM"
    },

    dueDate: { type: Date, required: true },

    // RELATED TO SECTION (UI shows Name + Type)
    relatedTo: {
        name: { type: String },
        type: {
            type: String,
            enum: ["CLIENT", "EMPLOYEE", "INTERNAL"],
        }
    },

    // WHO CREATED THE TASK
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    // WHO IS RESPONSIBLE (shown in My Tasks & Team Tasks)
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },

    // VISIBLE IN TEAM TASKS TAB
    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },

}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
