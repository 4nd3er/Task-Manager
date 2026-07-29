import type { APIRoute } from "astro";
import prisma from "../lib/prisma";
import bcrypt from "bcrypt";
import { Prisma } from "../../prisma/generated/client";
import jwt from "jsonwebtoken";
const saltRounds = import.meta.env.SALT_ROUNDS as string;
const secret = import.meta.env.JWT_SECRET as string;

type authTypes = {
    email: string;
    password: string;
}

type User = {
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

const response = (message: string, status: number = 200, isError: boolean = false) => {
    return new Response(JSON.stringify({ [!isError ? "message" : "error"]: message }), {
        headers: { "Content-Type": "application/json" },
        status
    });
}

export const auth = async (data: authTypes) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email: data.email,
            }
        })
        const match = bcrypt.compareSync(data.password, user?.password ?? '');

        if (!user && !match) {
            return response("Correo o contraseña incorrectos.", 404, true)
        }

        const userSession = {
            ...user,
            password: null
        }

        const token = jwt.sign(userSession, secret, {
            expiresIn: "1h"
        });

        return response(token)
    } catch (error: any) {
        return response(error.message);
    }
}

export const registerUser = async (data: User) => {
    try {
        const dataCleaned = {
            email: data.email,
            userName: data.userName,
            password: data.password
        };
        const salt = bcrypt.genSaltSync(Number(saltRounds));
        const hash = bcrypt.hashSync(dataCleaned.password, salt);
        dataCleaned.password = hash;
        const user = await prisma.user.create({
            data: dataCleaned
        })
        if (!user) {
            return response(user);
        }
        return response("User created succesfully");
    } catch (error: any) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            return response("El correo ya existe.", 402, true);
        }

        return response(JSON.stringify(error?.message));
    }
}

// export const getUsers: APIRoute = async () => {
//     const users = await prisma.user.findMany({
//         include: { projects: true },
//     });

//     return new Response(JSON.stringify(users), {
//         headers: { "Content-Type": "application/json" },
//     });
// };
