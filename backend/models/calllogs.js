import mongoose from "mongoose";

const callSchema = new mongoose.Schema({

    // Who is handling the call (internal employee)
    employeeId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Employee",
        required: true
    },

    // Type: Incoming OR Outgoing
    type: {
        type: String,
        enum: ["INCOMING", "OUTGOING"],
        required: true
    },

    // Source party (Client / Customer / Person)
    from: {
        type: String,
        required: true
    },

    // Destination party (Employee / Support / Department)
    to: {
        type: String,
        required: true
    },

    // Call duration (formatted string "5m 12s" or "0s")
    duration: {
        type: String,
        default: "0s"
    },

    // Outcome of the call
    outcome: {
        type: String,
        enum: ["CONNECTED", "NO_ANSWER", "FAILED"],
        required: true
    },

    // When the call happened
    dateTime: {
        type: Date,
        required: true
    },

    // Optional notes
    notes:  {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Note",
        required: true
    }

}, { timestamps: true });

export default mongoose.model("Call", callSchema);
