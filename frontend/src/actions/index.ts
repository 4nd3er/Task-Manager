import { defineAction } from "astro:actions";
import { loginSchema, emailSchema, registerSchema, passwordSchema, projectSchema } from "../schema/config";
import { auth, emailResetPassword, registerUser, resetPassword } from "../api/users";
import { verifyToken } from "../utils/auth";
import { createProject } from "../api/projects";

export const server = {
    login: defineAction({
        input: loginSchema,
        accept: 'form',
        handler: async (input) => {
            const response = await auth(input);
            return response.json();
        }
    }),
    recoveryPasswordEmail: defineAction({
        input: emailSchema,
        accept: 'form',
        handler: async (input) => {
            const response = await emailResetPassword(input.email);
            return response.json();
        }
    }),
    resetPassword: defineAction({
        input: passwordSchema,
        accept: 'form',
        handler: async (input, context) => {
            const user = verifyToken(context.params.token ?? "") as { email: string };
            const inputData = { ...input, email: user.email }
            const response = await resetPassword(inputData);
            return response.json();
        }
    }),
    register: defineAction({
        input: registerSchema,
        accept: 'form',
        handler: async (input) => {
            const response = await registerUser(input);
            return response.json();
        }
    }),
    logout: defineAction({
        accept: 'form',
        handler: async (_, context) => {
            context.cookies.delete("session", {
                path: "/",
            });
            return {
                success: true,
            }
        }
    }),
    createProject: defineAction({
        input: projectSchema,
        accept: 'form',
        handler: async (input, context) => {
            const dataObj = {
                data: input,
                userId: context.locals.user?.id ?? 0
            }
            const response = await createProject(dataObj);
            return response?.json();
        }
    })
}