import { Request, Response } from "express";
import { askMathTeacher } from "../services/user.js";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import {
    sendSuccess,
    sendError,
    hashPassword,
    comparePassword,
    generateToken
} from "../utils/index.js";
import {
    findUserByEmail,
    findUserById,
    createUser,
    createQuestion
} from "../repository/index.js";


export const homeController = (req: Request, res: Response) => {
    res.json({ message: "Math Teacher API çalışıyor" });
};


export const signupController = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return sendError(res, "Email zaten kayıtlı", 400);
        }

        const hashedPassword = await hashPassword(password);

        const user = await createUser({ name, email, hashedPassword });

        const token = generateToken({ userId: user.id });

        sendSuccess(res, { token });

    } catch (error) {
        console.error(error);
        sendError(res, "sunucu hatası", 500);
    }
};

export const loginController = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await findUserByEmail(email);

        if (!user) {
            return sendError(res, "email veya şifre hatalı", 401);
        }

        const isValidPassword = await comparePassword(password, user.hashedPassword);

        if (!isValidPassword) {
            return sendError(res, "email veya şifre hatalı", 401);
        }

        const token = generateToken({ userId: user.id });

        sendSuccess(res, { token });

    } catch (error) {
        console.error(error);
        sendError(res, "sunucu hatası", 500);
    }
};

export const askController = async (req: AuthRequest, res: Response) => {
    const { question } = req.body;
    console.log(req.user?.userId);
    try {
        const response = await askMathTeacher(question);

        const savedRecord = await createQuestion({
            text: question,
            answer: response,
            userId: req.user!.userId
        });
        console.log(savedRecord);

        sendSuccess(res, { comment: response });

    } catch (error: any) {
        console.log(error);
        sendError(res, error.message, 500);
    }
};

export const profileController = async (req: AuthRequest, res: Response) => {
    try {
        const user = await findUserById(req.user!.userId);

        if (!user) {
            return sendError(res, "Kullanıcı bulunamadı", 404);
        }

        sendSuccess(res, { user });

    } catch (error) {
        console.error('User route hatası:', error);
        sendError(res, "Sunucu hatası", 500);
    }
};


