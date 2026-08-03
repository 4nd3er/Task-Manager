import { defineMiddleware } from "astro:middleware";
import { verifyToken } from "./utils/auth";

type userInfo = {
    email: string;
    userName: string;
}

const protectedRoutes = [
    "/home",
];

export const onRequest = defineMiddleware((context, next) => {
    const token = context.cookies.get("session")?.value ?? "";

    const isProtected = protectedRoutes.some((route) =>
        context.url.pathname.startsWith(route)
    );

    const user = verifyToken(token);
    if (isProtected && !user) {
        return context.redirect("/");
    }

    context.locals.user = user as userInfo;

    return next();
});