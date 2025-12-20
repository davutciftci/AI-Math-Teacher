import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { HttpStatus } from "../utils/httpStatus.js";

export const validate = (schema: ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            return res.status(HttpStatus.BAD_REQUEST).json({
                status: "error",
                message: result.error.issues[0].message
            });
        }

        req.body = result.data;
        next();
    };
};
