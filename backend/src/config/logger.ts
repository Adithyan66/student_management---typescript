// src/config/logger.ts
import { createLogger, format, transports } from "winston";

const { combine, timestamp, printf, errors } = format;

// Define custom log format
const logFormat = printf(({ level, message, timestamp, stack }) => {
    return `${timestamp} [${level}]: ${stack || message}`;
});

// Create and export logger instance
export const logger = createLogger({
    level: process.env.LOG_LEVEL || "info",
    format: combine(
        timestamp(),
        errors({ stack: true }), // capture stack trace
        logFormat
    ),
    transports: [
        new transports.Console(),
        // You can add file transports here
    ],
});
