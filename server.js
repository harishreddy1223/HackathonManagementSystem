import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import hackathonRoutes from "./routes/Hackathon.js";
import teamRoutes from "./routes/team.js";
import userRoutes from "./routes/user.js";
import adminRoutes from "./routes/admin.js";
import eventRoutes from "./routes/Event.js";   // ⭐ NEW EVENT ROUTES

dotenv.config();

const app = express();

// Check if MongoDB URI exists
if (!process.env.MONGODB_URI) {
  console.error("❌ ERROR: MONGODB_URI missing in .env");
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
    process.exit(1);
  });

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/hackathons", hackathonRoutes);
app.use("/api/events", eventRoutes);   // ⭐ EVENT ROUTES MOUNTED HERE
app.use("/api/teams", teamRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// 404 Fallback
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("💥 Server Error:", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
