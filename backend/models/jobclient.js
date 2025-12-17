import mongoose from "mongoose";

const jobClientSchema = new mongoose.Schema({

    // Which employee is deployed / assigned
    employee: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Employee",
        required: true
    },

    // Current job this person is deployed to
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
    },

    // Current client deployment details
    currentAssignment: {

        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee"
        },

        location: String,              // Office location / Remote
        reportingTo: String,           // Manager / Client contact
        projectRole: String,           // DevOps / React Developer etc.

        shiftName: String,             // Day Shift / Night Shift
        timings: String,               // 09:00–06:00 PM
        weeklyOff: String,             // Saturday-Sunday
        breakDuration: String          // 1 hour, etc.
    },

    // Full deployment history
    history: [
        {
            client: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Employee"
            },
            job: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Job"
            },
            role: String,
            startDate: Date,
            endDate: Date,
            reasonForEnding: String
        }
    ],

    createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("JobClient", jobClientSchema);
