import express from "express";
import upload from "../middlewares/upload.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";
import {
    uploadDocument,
    getDocumentsByEmployee,
    updateDocument,
    deleteDocument
} from "../controllers/document.js";

const router = express.Router();

// Upload (Employee + Admin)
router.post(
    "/upload",
    authMiddleware,
    upload.single("file"),
    uploadDocument
);

// Get all docs of employee
router.get(
    "/employee/:employeeId",
    authMiddleware,
    getDocumentsByEmployee
);

// Update document (status change) → Admin only
router.put(
    "/update/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    updateDocument
);

// Delete document (Admin + Owner)
router.delete(
    "/delete/:id",
    authMiddleware,
    deleteDocument
);

export default router;
