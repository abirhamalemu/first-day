const express = require("express");
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from "./routes/authRoutes";
import { connectDB } from "./config/db";
const app = express();
connectDB();
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
