
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const TOKEN_ISSUER = "careertrack-api";
const TOKEN_AUDIENCE = "careertrack-client";

export const SESSION_DURATION_MS = 60 * 60 * 1000;

export function createToken(userId: string): string {
  return jwt.sign({}, env.JWT_SECRET, {
    algorithm: "HS256",
    subject: userId,
    issuer: TOKEN_ISSUER,
    audience: TOKEN_AUDIENCE,
    expiresIn: "1h",
  });
}

export function verifyToken(token: string): string {
  const payload = jwt.verify(token, env.JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: TOKEN_ISSUER,
    audience: TOKEN_AUDIENCE,
  });

  if (
    typeof payload === "string" ||
    typeof payload.sub !== "string" ||
    !payload.sub
  ) {
    throw new Error("Invalid authentication token");
  }

  return payload.sub;
}
