import Salary from "../models/salary.js";

// Get Salary by Employee
export const getSalaryByEmployee = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const salary = await Salary.findOne({ employeeId });

        if (!salary) {
            return res.status(404).json({ message: "Salary not found" });
        }

        res.status(200).json({ salary });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Add or Update Salary
export const addOrUpdateSalary = async (req, res) => {
    try {
        const { employeeId } = req.body;

        let salary = await Salary.findOne({ employeeId });

        if (salary) {
            // Update existing salary
            salary = await Salary.findOneAndUpdate(
                { employeeId },
                req.body,
                { new: true }
            );
            return res.status(200).json({ message: "Salary updated", salary });
        }

        // Create new salary
        salary = await Salary.create(req.body);
        res.status(201).json({ message: "Salary added", salary });

    } catch (error) {
        res.status(500).json({ message: "Error saving salary", error });
    }
};
