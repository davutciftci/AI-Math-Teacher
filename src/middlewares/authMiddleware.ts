import { HttpStatus } from "../utils/httpStatus.js";
import { Response, NextFunction } from "express";
import { verifyToken, sendError } from "../utils/index.js";
import { AuthRequest } from "../types/user.js";

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return sendError(res, "token bulunamadı", HttpStatus.UNAUTHORIZED);
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return sendError(res, "geçersiz token formatı", HttpStatus.UNAUTHORIZED);
        }

        const decoded = verifyToken(token)

        req.user = decoded;

        next()

    } catch (error) {
        return sendError(res, "token geçersiz veya süresi dolmuş", HttpStatus.UNAUTHORIZED);
    }
};
