
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { verifyToken } from "../utils/token.js";
import { AUTH_COOKIE_NAME } from "../utils/cookie.js";

export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[AUTH_COOKIE_NAME];

  if (typeof token !== "string" || !token) {
    res.status(401).json({
      message: "Authentication required.",
    });
    return;
  }

  try {
    const userId = verifyToken(token);

    res.locals.userId = userId;
  } catch {
    res.status(401).json({
      message: "Invalid or expired session.",
    });
    return;
  }

  next();
}
