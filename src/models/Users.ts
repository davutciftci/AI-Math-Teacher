import { z } from "zod";


export const UserSignupSchema = z.object({
    name: z
        .string()
        .min(2, "İsim en az 2 karakter olmalı")
        .max(50, "İsim en fazla 50 karakter olabilir"),
    email: z
        .string()
        .email("Geçerli bir email adresi girin"),
    password: z
        .string()
        .min(6, "Şifre en az 6 karakter olmalı")
        .max(100, "Şifre en fazla 100 karakter olabilir")
});


export const UserLoginSchema = z.object({
    email: z
        .string()
        .email("Geçerli bir email adresi girin"),
    password: z
        .string()
        .min(1, "Şifre boş olamaz")
});


/** Signup giriş tipi */
export type UserSignupInput = z.infer<typeof UserSignupSchema>;

/** Login giriş tipi */
export type UserLoginInput = z.infer<typeof UserLoginSchema>;

/**
 * Kullanıcı Response Tipi
 * API'dan dönen kullanıcı bilgileri
 */
export interface UserResponse {
    id: string;
    name: string;
    email: string;
}

/**
 * Auth Response Tipi
 * Login/Signup başarılı-response
 */
export interface AuthResponse {
    status: "success" | "error";
    token?: string;
    message?: string;
}

/**
 * Profil Response Tipi
 * Profil endpoint dönen response
 */
export interface ProfileResponse {
    status: "success" | "error";
    user?: UserResponse;
    message?: string;
}
