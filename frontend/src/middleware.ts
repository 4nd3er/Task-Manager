import { defineMiddleware } from "astro:middleware";
import { verifyToken } from "./utils/auth";

import pages from "./utils/routes";

type userInfo = {
    email: string;
    userName: string;
    img: string;
}

export const onRequest = defineMiddleware((context, next) => {
    const token = context.cookies.get("session")?.value ?? "";

    const isProtected = pages.some((page) =>
        context.url.pathname.startsWith(page.route)
    );

    const user = verifyToken(token);
    if (isProtected && !user) {
        context.cookies.delete("session");
        return context.redirect("/");
    }

    context.locals.user = user as userInfo;

    return next();
});