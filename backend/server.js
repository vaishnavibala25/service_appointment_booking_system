import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";
import { initDB } from "./config/initDB.js";

import appointmentRoutes from "./routes/appointmentRoutes.js";
import adminRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const port=process.env.port || 5001

const app=express();

app.use(express.json());
app.use(cors());


app.use("/api/auth",authRoutes);
app.use("/api/services",serviceRoutes);
app.use("/api/staff",staffRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/admin", adminRoutes);

pool.query("SELECT current_database()")
  .then(res => console.log("Connected DB:", res.rows[0]))
  .catch(err => console.log(err));

app.listen(port,async()=>{
    console.log(`Server is running on ${port}`);
    await initDB();
})

pool.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.error("DB Connection Error", err));