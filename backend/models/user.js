import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: Date,
    gender: String,
    mobile: String,
    email: { type: String, unique: true, required: true },
    address: String,
    password: { type: String, required: true },

    employeeId: { type: String, unique: true },
    designation: String,
    department: String,
    employmentType: {
        type: String,
        enum: ["FULL_TIME", "PART_TIME", "CONTRACT"],
    },
    dateOfJoining: Date,
    totalExperience: Number,
    skills: [String],
    qualification: String,
    university: String,
    experienceSummary: String,

    role: {
        type: String,
        enum: ["ADMIN", "EMPLOYEE", "CLIENT"],
        default: "EMPLOYEE"
    },

    internalOwner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },

    isDeployed: { type: Boolean, default: false },

    deployedToClient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "CompanyClient"  // correct
},

    deployedSince: Date,

    recruiter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    },

    assignedJobs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
    }],

    status: {
        type: String,
        enum: ["ACTIVE", "INACTIVE"],
        default: "ACTIVE"
    },
    company:[{type: mongoose.Schema.Types.ObjectId,
        ref: "Client"}]
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
