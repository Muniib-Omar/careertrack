import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Security middleware
app.use(helmet());

// Allow frontend communication
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

// Parse JSON request bodies
app.use(express.json());

// Root endpoint
app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to the CareerTrack API",
    version: "1.0.0",
  });
});

// Health-check endpoint
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "CareerTrack API",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`CareerTrack API running on http://localhost:${PORT}`);
});
