import { Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma, askMathTeacher } from "../services/useServices.js";
import { AuthRequest, JWT_SECRET } from "../middlewares/authMiddleware.js";
import { UserSignupSchema, UserLoginSchema } from "../models/Users.js";


export const homeController = (req: any, res: Response) => {
    res.json({ message: "Math Teacher API çalışıyor" });
};


export const signupController = async (req: any, res: Response) => {
    try {
        // Zod 
        const validationResult = UserSignupSchema.safeParse(req.body);

        if (!validationResult.success) {
            return res.status(400).json({
                status: "error",
                message: validationResult.error.issues[0].message
            });
        }

        const { name, email, password } = validationResult.data;

        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({
                status: "error",
                message: "Email zaten kayıtlı"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                hashedPassword
            }
        });

        const token = jwt.sign(
            {
                userId: user.id,
            },
            JWT_SECRET,
            { expiresIn: "12h" }
        );

        res.json({ status: "success", token });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "sunucu hatası"
        });
    }
};

export const loginController = async (req: any, res: Response) => {
    try {
        // Zod
        const validationResult = UserLoginSchema.safeParse(req.body);

        if (!validationResult.success) {
            return res.status(400).json({
                status: "error",
                message: validationResult.error.issues[0].message
            });
        }

        const { email, password } = validationResult.data;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "email veya şifre hatalı"
            });
        }

        const isValidPassword = await bcrypt.compare(password, user.hashedPassword);

        if (!isValidPassword) {
            return res.status(401).json({
                status: "error",
                message: "email veya şifre hatalı"
            });
        }

        const token = jwt.sign(
            {
                userId: user.id,
            },
            JWT_SECRET,
            { expiresIn: "12h" }
        );

        res.json({ status: "success", token });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "sunucu hatası"
        });
    }
};

export const askController = async (req: AuthRequest, res: Response) => {
    const { question } = req.body;
    console.log(req.user?.userId);
    try {
        const response = await askMathTeacher(question);

        const savedRecord = await prisma.question.create({
            data: {
                text: question,
                answer: response,
                userId: req.user!.userId
            }
        });
        console.log(savedRecord);

        res.json({ status: "success", comment: response });

    } catch (error: any) {
        console.log(error);
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
};

export const profileController = async (req: AuthRequest, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user!.userId },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'Kullanıcı bulunamadı'
            });
        }

        res.json({
            status: 'success',
            user
        });

    } catch (error) {
        console.error('User route hatası:', error);
        res.status(500).json({
            status: 'error',
            message: 'Sunucu hatası'
        });
    }
};
