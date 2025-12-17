const noteSchema = new mongoose.Schema({
     job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },
    note: { type: String, required: true },

    date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Note", noteSchema);
