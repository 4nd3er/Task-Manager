import { z } from "astro/zod";

export const emailSchema = z.object({
    email: z
        .email("El correo no es válido")
        .trim()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "El correo es obligatorio",
        }),
})

const passwordField = z
    .string()
    .trim()
    .min(8, "Minimo 8 caracteres")
    .nullable()
    .transform((value) => value ?? "")
    .refine((value) => value.length > 0, {
        message: "La contraseña es obligatoria",
    });


export const passwordSchema = z.object({
    password: passwordField,
    confirmPassword: passwordField,
}).refine((data) => data.password === data.confirmPassword, {
    error: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
});

export const passwordResetSchema = passwordSchema.extend({
    email: z.email("El correo no es válido"),
})

export const loginSchema = emailSchema.extend({
    password: passwordField
})


export const registerSchema = loginSchema.extend({
    ...passwordResetSchema.shape,
    userName: z.string()
        .trim()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "El nombre de usuario es obligatorio",
        }),
}).refine((data) => data.password === data.confirmPassword, {
    error: "La contraseñas no coinciden",
    path: ['confirmPassword']
})

export const projectSchema = z.object({
    title: z.string()
        .trim()
        .nullable()
        .transform((value) => value ?? "")
        .refine((value) => value.length > 0, {
            message: "El titulo es obligatorio",
        })
})