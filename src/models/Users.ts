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
