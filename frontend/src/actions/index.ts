import { defineAction } from "astro:actions";
import { loginSchema, registerSchema } from "../schema/config";


export const server = {
    login: defineAction({
        input: loginSchema,
        accept: 'form',
        handler: async (input, context) => {
            // TODO: send to endpoints backend in handlers
            return `Hello, ${JSON.stringify(input)}!`;
        }
    }),
    register: defineAction({
        input: registerSchema,
        accept: 'form',
        handler: async (input, context) => {
            return `Hello, ${input.email}!`;
        }
    }),
}