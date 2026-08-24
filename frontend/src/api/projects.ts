import prisma from "../lib/prisma";
import { response } from "../utils/responseReq";

export const getProjectsByUserId = async (userId: number) => {
    try {
        const userProjects = await prisma.usersOnProjects.findMany({
            where: {
                userId
            },
            omit: {
                id: true,
                userId: true,
                projectId: true
            },
            include: {
                user: {
                    omit: {
                        id: true,
                        password: true,
                        img: true,
                    }
                },
                project: {
                    include: {
                        tasks: true
                    }
                },
            }
        })

        if (!userProjects) return response("proyectos no encontrados");

        return response(userProjects);
    } catch (error: any) {
        console.log('error: ', error)
        return response(error.message);
    }
}

export const createProject = async ({ data, userId }: { data: { title: string }, userId: number }) => {
    try {
        const projectCreated = await prisma.project.create({
            data: {
                ...data,
                users: {
                    create: {
                        userId,
                        isAuthor: true
                    }
                }
            },
        });

        if (!projectCreated) {
            return response("falló la creación, intentalo nuevamente");
        }
        return response(projectCreated);
    } catch (error: any) {
        console.log('error: ', error);
    }
}