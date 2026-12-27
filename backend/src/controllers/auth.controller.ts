
import type { Request, Response } from "express";

import {
  registerSchema,
  loginSchema,
} from "../schemas/auth.schema.js";

import {
  registerUser,
  loginUser,
  getUserById,
} from "../services/auth.service.js";

import { createToken } from "../utils/token.js";

import {
  AUTH_COOKIE_NAME,
  authCookieOptions,
  baseCookieOptions,
} from "../utils/cookie.js";

export async function register(
  req: Request,
  res: Response
): Promise<void> {
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      message: "Invalid registration data.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  const user = await registerUser(result.data);
  const token = createToken(user.id);

  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);

  res.status(201).json({
    message: "Account created successfully.",
    user,
  });
}

export async function login(
  req: Request,
  res: Response
): Promise<void> {
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      message: "Invalid login data.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  const user = await loginUser(result.data);
  const token = createToken(user.id);

  res.cookie(AUTH_COOKIE_NAME, token, authCookieOptions);

  res.status(200).json({
    message: "Login successful.",
    user,
  });
}

export function logout(
  _req: Request,
  res: Response
): void {
  res.clearCookie(AUTH_COOKIE_NAME, baseCookieOptions);

  res.status(200).json({
    message: "Logout successful.",
  });
}

export async function getMe(
  _req: Request,
  res: Response
): Promise<void> {
  const userId = res.locals.userId;

  if (typeof userId !== "string" || !userId) {
    res.status(401).json({
      message: "Authentication required.",
    });
    return;
  }

  const user = await getUserById(userId);

  res.status(200).json({
    user,
  });
}
