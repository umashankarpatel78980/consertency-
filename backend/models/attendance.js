const attendanceSchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
    date: { type: Date, required: true },
   status: { 
    type: String, 
    enum: ["PRESENT", "ABSENT", "LATE", "HALF_DAY", "LEAVE"], 
    default: "PRESENT" 
  },
    checkIn: { type: String },  // "09:00 AM"
    checkOut: { type: String }, // "06:00 PM"

  totalHours: { type: String, default: "0h 00m" },

}, { timestamps: true });

export default mongoose.model("Attendance", attendanceSchema);
