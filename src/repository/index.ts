export { prisma } from "./prisma.js";

export { findUserByEmail, findUserById, createUser } from "./user.repository.js";

export { createQuestion, findQuestionsByUserId } from "./question.repository.js";
