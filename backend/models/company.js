import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  name: { type: String, required: true },
  industry: String,
  location: String,
  website: String,

  primaryContact: {
    clientName: String,
    phone: String,
    email: String,
  },

  companyDetails: {
    legalName: String,
    headquarters: String,
    companySize: String,
  },

  status: {
    type: String,
    enum: ["Active", "Inactive"],
    default: "Active",
  },

  notes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Note",
    },
  ],
  jobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
  invoices: [{ type: mongoose.Schema.Types.ObjectId, ref: "Invoice" }],
});

export default mongoose.model("CompanyClient", CompanySchema);
