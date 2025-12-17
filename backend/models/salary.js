import mongoose from "mongoose";

const SalarySchema = new mongoose.Schema({
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
    
    annualCTC: String,
    monthlyGross: String,
    basicSalary: String,
    allowances: String,
    
    payoutInfo: {
        paymentCycle: String,
        bankName: String,
        accountNumber: String,
        ifsc: String
    }
}, { timestamps: true });

export default mongoose.model("Salary", SalarySchema);
