import { Response } from "express";

export const sendSuccess = <T>(res: Response, data?: T, statusCode: number = 200) => {
    return res.status(statusCode).json({
        status: "success",
        ...data
    });
};

export const sendError = (res: Response, message: string, statusCode: number = 400) => {
    return res.status(statusCode).json({
        status: "error",
        message
    });
};
