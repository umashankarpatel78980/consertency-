import mongoose from "mongoose";

const InvoiceSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },
  invoiceId: String,
  issueDate: Date,
  dueDate: Date,
  amount: Number,
  status: {
    type: String,
    enum: ["PENDING", "PAID", "OVERDUE"]
  }
}, { timestamps: true });

module.exports = mongoose.model("Invoice", InvoiceSchema);
