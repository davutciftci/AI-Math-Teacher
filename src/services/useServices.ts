import { PrismaClient } from "@prisma/client";
import { GoogleGenAI } from "@google/genai";

// Prisma Client - Veritabanı işlemleri için
export const prisma = new PrismaClient();

// Gemini AI servisi
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

/**
 * Matematik Öğretmeni AI Servisi
 * Gemini API kullanarak matematik sorularına cevap verir
 * @param question - Kullanıcının sorduğu matematik sorusu
 * @returns AI'ın cevabı
 */
export async function askMathTeacher(question: string): Promise<string> {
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

        return response.text || "";

    } catch (error: any) {
        console.error("Gemini API Hatası:", error);
        throw new Error(error.message || "AI servisine ulaşılamadı");
    }
}
