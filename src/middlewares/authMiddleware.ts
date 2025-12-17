import { Request, Response, NextFunction } from "express";
import { verifyToken, sendError } from "../utils/index.js";

export interface AuthRequest extends Request {
    user?: {
        userId: string;
    };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return sendError(res, "token bulunamadı", 401);
        }
        const token = authHeader.split(" ")[1];

        if (!token) {
            return sendError(res, "geçersiz token formatı", 401);
        }

        const decoded = verifyToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return sendError(res, "token geçersiz veya süresi dolmuş", 401);
    }
};

