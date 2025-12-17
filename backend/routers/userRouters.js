import express from "express";
import {
  signup,
  login,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getAllEmployees,
  getEmployeeById,
  getAllClients,
  getEmployeesByClient
} from "../controllers/userController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// AUTH
router.post("/signup", signup);
router.post("/login", login);

// CRUD
router.post("/", authMiddleware, roleMiddleware("ADMIN"), createEmployee);
router.get("/employee", authMiddleware, roleMiddleware("ADMIN"), getAllEmployees);
router.get("/client", authMiddleware, roleMiddleware("ADMIN"), getAllClients);
router.get("/:id", authMiddleware, roleMiddleware("ADMIN", "EMPLOYEE"), getEmployeeById);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN"), updateEmployee);
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), deleteEmployee);
router.get(
  "/client/:clientId/employees",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getEmployeesByClient
);


export default router;
