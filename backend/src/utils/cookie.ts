
import type { CookieOptions } from "express";
import { env } from "../config/env.js";
import { SESSION_DURATION_MS } from "./token.js";

export const AUTH_COOKIE_NAME = "careertrack_session";

export const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

export const authCookieOptions: CookieOptions = {
  ...baseCookieOptions,
  maxAge: SESSION_DURATION_MS,
};
