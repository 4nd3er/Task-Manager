// src/utils/auth.ts
import jwt from "jsonwebtoken";
const SECRET = import.meta.env.JWT_SECRET;

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}