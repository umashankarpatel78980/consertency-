const leaveSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },

  leaveType: {
    type: String,
    enum: ["SICK_LEAVE", "CASUAL_LEAVE", "PRIVILEGE_LEAVE"],
    required: true
  },

  fromDate: { type: Date, required: true },
  toDate: { type: Date, required: true },

  reason: { type: String },

  status: { 
    type: String, 
    enum: ["PENDING", "APPROVED", "REJECTED"], 
    default: "PENDING" 
  }
}, { timestamps: true });

export default mongoose.model("Leave", leaveSchema);
