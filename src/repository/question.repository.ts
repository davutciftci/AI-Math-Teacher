import { prisma } from "./prisma.js";

export const createQuestion = async (data: { text: string; answer: string; userId: string }) => {
    return prisma.question.create({ data });
};

export const findQuestionsByUserId = async (userId: string) => {
    return prisma.question.findMany({
        where: { userId },
        orderBy: { id: "desc" }
    });
};
