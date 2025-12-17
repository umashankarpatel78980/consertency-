import express from "express";
import {
  createCompany,
  getAllCompany,
  getCompanyById,
  updateCompany,
  deleteCompany
} from "../controllers/company.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateObjectId } from "../middlewares/validateobjectid.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, createCompany);

// GET ALL
router.get("/", authMiddleware, getAllCompany);

// GET BY ID
router.get("/:id", authMiddleware, validateObjectId, getCompanyById);

// UPDATE
router.put("/:id", authMiddleware, validateObjectId, updateCompany);

// DELETE
router.delete("/:id", authMiddleware, validateObjectId, deleteCompany);

export default router;
