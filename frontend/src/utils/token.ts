import jwt from "jsonwebtoken";
const SECRET = import.meta.env.JWT_SECRET as string;

export const generateToken = (payload: string | {}, timeExpired?: number) => {
    return jwt.sign(payload, SECRET, {
        expiresIn: timeExpired ? timeExpired : "1h"
    });

}