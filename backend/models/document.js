import mongoose from "mongoose";
const documentSchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
    docName: String,
    category: String,
    fileUrl: String,
    size: String,
    uploadDate: Date,
    status: { 
    type: String, 
    enum: ["VERIFIED", "PENDING"], 
    default: "PENDING" 
  },
}, { timestamps: true });

export default mongoose.model("Document", documentSchema);
