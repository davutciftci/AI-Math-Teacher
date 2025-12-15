import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

// JWT Secret - production'da environment variable kullanılmalı
const JWT_SECRET = process.env.JWT_SECRET || "YOUR_SECRET_KEY";

// Request tipini genişlet
export interface AuthRequest extends Request {
    user?: {
        userId: string;
    };
}

/**
 * Auth Middleware
 * Token doğrulama işlemi yapar
 * Geçerli token yoksa 401 hatası döner
 */
export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "token bulunamadı"
            });
        }
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                status: "error",
                message: "geçersiz token formatı"
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            status: "error",
            message: "token geçersiz veya süresi dolmuş"
        });
    }
};

export { JWT_SECRET };
