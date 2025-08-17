
import express, { Application, Request, Response, NextFunction } from "express";
import "reflect-metadata"; // Required by Inversify
import { json, urlencoded } from "body-parser";
import { logger } from "./config/logger";
import { studentRouter } from "./routes/studentRoutes";
import { errorHandler } from "./middleware/errorHandler";
import cors from "cors";
export const app: Application = express();

// Middleware
app.use(json());
app.use(urlencoded({ extended: true }));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "OK", uptime: process.uptime() });
});

// Routes
app.use("/api/students", studentRouter);

// 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({ message: "Resource not found" });
});

// Global error handler
app.use(errorHandler);

