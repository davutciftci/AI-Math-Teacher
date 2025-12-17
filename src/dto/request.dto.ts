import { z } from "zod";
import { UserSignupSchema, UserLoginSchema } from "../models/Users.js";

export type SignupDto = z.infer<typeof UserSignupSchema>;
export type LoginDto = z.infer<typeof UserLoginSchema>;

export interface AskDto {
    question: string;
}
