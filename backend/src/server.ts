import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import prisma from "./config/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to CareerTrack API",
    version: "1.0.0",
  });
});

app.get("/api/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: "healthy",
      service: "CareerTrack API",
      database: "connected",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    res.status(503).json({
      status: "unhealthy",
      service: "CareerTrack API",
      database: "disconnected",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  }
});

app.listen(PORT, () => {
  console.log(`CareerTrack API running on port ${PORT}`);
});