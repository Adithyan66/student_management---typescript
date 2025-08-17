
// src/utils/catchAsync.ts
import { Request, Response, NextFunction, RequestHandler } from "express";

// Wrap async Express handlers to catch errors and forward
export const catchAsync = (fn: RequestHandler) => (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};