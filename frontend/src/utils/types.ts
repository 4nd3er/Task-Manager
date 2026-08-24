import type { Task } from "../../prisma/generated/client";

export type authTypes = {
    email: string;
    password: string;
}

export type UserTypes = {
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export type userInfoTypes = {
    id: number;
    email: string;
    userName: string;
    img: string;
}

type User = {
    userName: string;
    email: string;
};

type Project = {
    title: string;
    tasks: Task[];
};

export type projectsTypes = {
    isAuthor: boolean;
    user: User;
    project: Project;
};
