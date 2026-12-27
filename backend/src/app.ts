
import express from "express";
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import prisma from "./config/database.js";
import authRoutes from "./routes/auth.routes.js";
import { AuthError } from "./services/auth.service.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

// Cross-site request protection
app.use("/api", (req, res, next) => {
  const safeMethods = ["GET", "HEAD", "OPTIONS"];

  if (safeMethods.includes(req.method)) {
    next();
    return;
  }

  if (req.get("origin") !== env.CLIENT_URL) {
    res.status(403).json({
      message: "Request origin is not allowed.",
    });
    return;
  }

  next();
});

// API welcome endpoint
app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to CareerTrack API",
    version: "1.0.0",
  });
});

// Database health monitoring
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

// Authentication routes
app.use("/api/auth", authRoutes);

// Handle unknown endpoints
app.use((_req, res) => {
  res.status(404).json({
    message: "Endpoint not found.",
  });
});

// Centralized error handling
app.use(
  (
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    if (res.headersSent) {
      next(error);
      return;
    }

    if (error instanceof AuthError) {
      res.status(error.statusCode).json({
        message: error.message,
      });
      return;
    }

    if (typeof error === "object" && error !== null) {
      if (
        "type" in error &&
        error.type === "entity.parse.failed"
      ) {
        res.status(400).json({
          message: "Invalid JSON request.",
        });
        return;
      }

      if (
        "type" in error &&
        error.type === "entity.too.large"
      ) {
        res.status(413).json({
          message: "Request body is too large.",
        });
        return;
      }
    }

    console.error(
      "Unhandled API error:",
      error instanceof Error ? error.name : "Unknown error"
    );

    res.status(500).json({
      message: "Internal server error.",
    });
  }
);

export default app;
