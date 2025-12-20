export { SignupDto as UserSignupInput, LoginDto as UserLoginInput } from "../dto/index.js";

export { UserDto as UserResponse, AuthResponseDto as AuthResponse, ProfileResponseDto as ProfileResponse } from "../dto/index.js";

import { Request } from "express";
export { Request };

export interface AuthRequest extends Request {
    user?: {
        userId: string;
    };
}