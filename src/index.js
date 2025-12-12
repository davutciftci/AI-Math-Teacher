import dotenv from "dotenv";
dotenv.config();

import express from "express";
import jwt from "jsonwebtoken";
import cors from "cors";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { GoogleGenAI } from "@google/genai";

const prisma = new PrismaClient();
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = "jwt-practice-secret-key-2024";

app.get("/", (req, res) => {
    res.json({ message: "Math Teacher API çalışıyor" })
});





async function askMathTeacher(question) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Sen deneyimli bir matematik öğretmenisin. 
Görevin:
- Matematik sorularını adım adım açıklamak
- Öğrencinin anlayabileceği basit bir dil kullanmak
- Gerektiğinde örnekler vermek
- Sadece matematik ile ilgili sorulara cevap vermek
- Matematik dışı sorulara kibarca "Ben sadece matematik sorularına yardımcı olabilirim" demek
Her zaman Türkçe cevap ver.
kullanıcının sorusu:${question}`,

        });


        return response.text; k

    } catch (error) {
        console.error("Gemini API Hatası:", error);
        throw new Error(error.message || "AI servisine ulaşılamadı");
    }
}

const authMiddleware = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "token bulunamadı"
            })
        }
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                status: "error",
                message: "geçersiz token formatı"
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            status: "error",
            message: "token geçersiz veya süresi dolmuş"
        });
    }
}
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                status: "error",
                message: "İsim, email ve şifre zorunludur"
            });
        }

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
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: "error",
                message: "Email ve şifre zorunludur"
            });
        }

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
});

app.post('/ask', authMiddleware, async (req, res) => {
    const { question } = req.body;
    console.log(req.user.userId)
    try {
        const response = await askMathTeacher(question);

        const savedRecord = await prisma.question.create({
            data: {
                text: question,
                answer: response,
                userId: req.user.userId
            }
        });
        console.log(savedRecord)


        res.json({ status: "success", comment: response });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});


app.post('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.userId },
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
});

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT} adresinde çalışıyor`);
});