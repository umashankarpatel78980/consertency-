import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    jobId: { type: String, unique: true }, 

    title: { type: String, required: true },

    client: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Employee",
  required: true
},

    location: { type: String },

    status: {
        type: String,
        enum: ["OPEN", "CLOSED"],
        default: "OPEN"
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },

    // Salary & Benefits Section
    salaryRange: {
        min: Number,
        max: Number
    },

    employmentType: String,        // Full-Time / Part-Time / Contract

    shift: String,                 // Night / Day etc.

    // Job Overview Section
    jobDescription: { type: String },

    responsibilities: [String],

    // Skills Required Section
    skills: [String],

    experienceRequired: String,    // "5+ Years"
    educationRequired: String,     // "B.S. in Computer Science"

    // Hiring Stats
    openings: { type: Number, default: 1 }, 
    pipelineCount: { type: Number, default: 0 },

    daysOpen: { type: Number, default: 0 },

    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Job", jobSchema);
