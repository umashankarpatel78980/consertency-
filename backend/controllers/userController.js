import Employee from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";


// ====================== SIGNUP ======================
export const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;

    const exist = await Employee.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email already exists" });

    const user = await Employee.create({
      firstName,
      lastName,
      email,
      password,
      role
    });

    return res.status(201).json({ message: "User registered successfully", user });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ====================== LOGIN ======================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Employee.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({ message: "Login successful", token, user });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ====================== CREATE EMPLOYEE ======================
export const createEmployee = async (req, res) => {
  try {
    const { password, ...rest } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password is required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const emp = new Employee({
      ...rest,
      password: hashedPassword,
    });

    await emp.save();

    return res.status(201).json(emp);

  } catch (err) {
    console.error("Create Employee Error:", err);
    return res.status(500).json({ message: err.message });
  }
};


// ====================== GET ALL ======================
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find({ role: "EMPLOYEE" });
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllClients = async (req, res) => {
  try {
    const employees = await Employee.find({ role: "CLIENT" });
    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getEmployeesByClient = async (req, res) => {
  try {
    const { clientId } = req.params;

    const employees = await Employee.find({
      deployedToClient: clientId,
      role: "EMPLOYEE"
    });

    res.status(200).json(employees);
  } catch (err) {
    res.status(500).json({ message: "Error fetching client employees", error: err });
  }
};



// ====================== GET BY ID ======================
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) return res.status(404).json({ message: "Employee not found" });

    res.status(200).json(employee);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ====================== UPDATE ======================
export const updateEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!emp) return res.status(404).json({ message: "Employee not found" });

    res.status(200).json(emp);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ====================== DELETE ======================
export const deleteEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);

    if (!emp) return res.status(404).json({ message: "Employee not found" });

    res.status(200).json({ message: "Employee deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
