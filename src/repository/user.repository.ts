import { prisma } from "./prisma.js";

export const findUserByEmail = async (email: string) => {
    return prisma.user.findUnique({
        where: { email }
    });
};

export const findUserById = async (id: string) => {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
        }
    });
};

export const createUser = async (data: { name: string; email: string; hashedPassword: string }) => {
    return prisma.user.create({ data });
};
