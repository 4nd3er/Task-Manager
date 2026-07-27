import { z } from "astro/zod";

export const loginSchema = z.object({
    email: z
        .email("El correo no es válido")
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "El correo es obligatorio",
        }),

    password: z
        .string()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "La contraseña es obligatoria",
        }),
});

export const registerSchema = loginSchema.extend({
    userName: z.string()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "El nombre de usuario es obligatorio",
        }),

    confirmPassword: z.string()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "La contraseña es obligatoria",
        })
}).refine((data) => data.password === data.confirmPassword, {
    error: "La contraseñas no coinciden",
    path: ['confirmPassword']
})