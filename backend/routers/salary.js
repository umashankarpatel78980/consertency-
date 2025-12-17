import express from "express";
import { addOrUpdateSalary, getSalaryByEmployee } from "../controllers/salary.js";

const router = express.Router();

// Add or Update Salary
router.post("/", addOrUpdateSalary);

// Get Salary by Employee ID
router.get("/:employeeId", getSalaryByEmployee);

export default router;
