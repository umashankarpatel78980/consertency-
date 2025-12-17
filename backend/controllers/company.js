import company from "../models/company.js";
import CompanyClient from "../models/company.js";

// Create Company
export const createCompany = async (req, res) => {
  try {
    const company = new CompanyClient(req.body);
    const saved = await company.save();
    res.status(201).json({ company: saved });
  } catch (err) {
    res.status(500).json({ message: "Error creating company", error: err });
  }
};

// Get All Companies
export const getAllCompany = async (req, res) => {
  try {
    const companies = await CompanyClient.find();

    res.json({companies });
  } catch (err) {
    res.status(500).json({ message: "Error fetching companies", error: err });
  }
};

// Get Company By ID
export const getCompanyById = async (req, res) => {
  try {
     const { ClientId } = req.params;
            const company = await CompanyClient.findOne({ ClientId });

    if (!company)
      return res.status(404).json({ message: "Company not found" });

    res.json({ company });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update Company
export const updateCompany = async (req, res) => {
  try {
    const updated = await CompanyClient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Company not found" });

    res.json({ Company: updated });
  } catch (err) {
    res.status(500).json({ message: "Error updating company", error: err });
  }
};

// Delete Company
export const deleteCompany = async (req, res) => {
  try {
    const deleted = await CompanyClient.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ message: "Company not found" });

    res.json({ message: "Company deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting company", error: err });
  }
};
