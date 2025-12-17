import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import employeeRoutes from "./routers/userRouters.js";
import documentRoutes from "./routers/document.js";
import salaryRoutes from "./routers/salary.js";
import companyRoutes from "./routers/company.js"
import jobRoutes from "./routers/job.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/users", employeeRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/companyclient", companyRoutes );
app.use("/api/job", jobRoutes);



app.get("/", (req, res) => {
  res.send("CRM Backend Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
