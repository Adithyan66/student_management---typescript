// src/config/index.ts
import dotenv from "dotenv";

// env
// Load environment variables from .env file
dotenv.config();

// Export configuration variables
export const PORT: number = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;
export const MONGODB_URI: string = process.env.MONGODB_URI || "mongodb://localhost:27017/student_management";