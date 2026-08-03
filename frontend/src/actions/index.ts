import { defineAction } from "astro:actions";
import { loginSchema, registerSchema } from "../schema/config";
import { auth, registerUser } from "../api/users";

export const server = {
    login: defineAction({
        input: loginSchema,
        accept: 'form',
        handler: async (input, context) => {
            const response = await auth(input);
            return response.json();
        }
    }),
    register: defineAction({
        input: registerSchema,
        accept: 'form',
        handler: async (input, context) => {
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
    })
}