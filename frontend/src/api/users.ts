import prisma from "../lib/prisma";
import { Prisma } from "../../prisma/generated/client";
import { generateToken } from "../utils/token";
import type { z } from "astro/zod";
import type { passwordResetSchema } from "../schema/config";
import { dataCompared, dataHashed } from "../utils/bcryptUtils";
import { transport } from "../utils/sendEmail";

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

const response = (message: string, isError: boolean = false) => {
    return new Response(JSON.stringify({ [!isError ? "message" : "error"]: message }), {
        headers: { "Content-Type": "application/json" },
    });
}

export const auth = async (data: authTypes) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        })
        const match = dataCompared({ data: data.password, encrypted: user?.password ?? '' });

        if (!user || !match) {
            return response("Correo o contraseña incorrectos.", true)
        }

        const userSession = {
            email: user?.email,
            userName: user?.userName,
            img: user?.img
        }

        const token = generateToken(userSession);

        return response(token)
    } catch (error: any) {
        return response(error.message. true);
    }
}

export const emailResetPassword = async (email: string) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email
            }
        })

        if (!user) {
            return response("El correo no es valido", true);
        }

        const userResetPassword = {
            email: user?.email,
            userName: user?.userName,
        }

        const token = generateToken(userResetPassword);
        const values = user.img.split("");

        const grid = `
            <table cellpadding="0" cellspacing="2" style="border-collapse:collapse;">
            ${Array.from({ length: 3 }, (_, row) => `
                <tr>
                ${Array.from({ length: 3 }, (_, col) => {
            const value = values[row * 3 + col];

            return `
                    <td style="
                        width:12px;
                        height:12px;
                        background:${value === "1" ? "#3b82f6" : "#d1d5db"};
                    "></td>
                    `;
        }).join("")}
                </tr>
            `).join("")}
            </table>
        `;
        const info = await transport.sendMail({
            from: '"Example Team" <team@example.com>', // sender address
            to: email, // list of recipients
            subject: "Recovery password", // subject line
            html: `
                ${grid}
                Hola ${user.userName}!
                <br />
                Este es el enlace para cambiar la contraseña
                <br />
                <b>http://localhost:4321/changePassword/${token}</b>
                <br />
                Si no enviaste el enlace, ignoralo
            `,
        });

        console.log("Message sent: %s", info.messageId);
        return response("Mensaje enviado satisfactoriamente. Revisa el correo");
    } catch (err: any) {
        console.error(err)
        return response(err, true);
    }
}

export const resetPassword = async (data: z.infer<typeof passwordResetSchema>) => {
    try {
        const newPasswordHashed = dataHashed(data.password);
        const userUpdated = await prisma.user.update({
            data: {
                password: newPasswordHashed
            },
            where: {
                email: data.email
            }
        })
        return response("contraseña guardada succesfully!");
    } catch (err: any) {
        console.error(err)
        return response("Ocurrio un error. intentalo de nuevo mas tarde", true);
    }
}

export const registerUser = async (data: User) => {
    try {
        const imgArray = Array(9).fill(0);
        imgArray.map(async (_, i) => {
            const value = Math.floor(Math.random() * 2);
            imgArray[i] = value;
        });
        const img = imgArray.join('');
        const passwordHashed = dataHashed(data.password);
        const dataCleaned = {
            email: data.email,
            userName: data.userName,
            password: passwordHashed,
            img
        };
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
            return response("El correo ya existe.", true);
        }

        return response(JSON.stringify(error?.message), true);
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
