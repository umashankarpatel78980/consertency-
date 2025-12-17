import Document from "../models/document.js";
import Employee from "../models/user.js";

// =============== UPLOAD (Employee + Admin) =================
export const uploadDocument = async (req, res) => {
    try {
        const { docName, category } = req.body;
        const employeeId = req.body.employeeId || req.user.id; 

        if (!req.file) {
            return res.status(400).json({ message: "File required" });
        }

        const fileUrl = `/uploads/documents/${req.file.filename}`;
        const size = req.file.size + " bytes";

        const doc = await Document.create({
            employeeId,
            docName,
            category,
            fileUrl,
            size,
            status: "PENDING"
        });

        return res.status(201).json(doc);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error" });
    }
};

// =============== GET DOCUMENTS (Employee + Admin) =================
export const getDocumentsByEmployee = async (req, res) => {
    try {
        const employeeId = req.params.employeeId;

        const docs = await Document.find({ employeeId }).sort({ createdAt: -1 });

        return res.json(docs);

    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};

// =============== UPDATE DOCUMENT STATUS =================
// Admin only
export const updateDocument = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const updated = await Document.findByIdAndUpdate(id, updateData, { new: true });

        return res.json(updated);

    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};

// =============== DELETE DOCUMENT (Admin + Owner) =================
export const deleteDocument = async (req, res) => {
    try {
        const doc = await Document.findById(req.params.id);

        if (!doc) return res.status(404).json({ message: "Not found" });

        // Employee can delete only his own docs
        if (req.user.role === "EMPLOYEE" && doc.employeeId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        // Delete file from server
        try {
            const fs = await import("fs");
            fs.unlink(`.${doc.fileUrl}`, () => {});
        } catch {}

        await doc.deleteOne();

        return res.json({ message: "Deleted successfully" });

    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
