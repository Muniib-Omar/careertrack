
import { Prisma } from "@prisma/client";
import prisma from "../config/database.js";

import {
  hashPassword,
  verifyPassword,
} from "../utils/password.js";

import type {
  RegisterInput,
  LoginInput,
} from "../schemas/auth.schema.js";

const publicUserSelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

export class AuthError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export async function registerUser(input: RegisterInput) {
  const passwordHash = await hashPassword(input.password);

  try {
    return await prisma.user.create({
      data: {
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        passwordHash,
      },
      select: publicUserSelect,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AuthError(
        "Unable to register with this email address.",
        409
      );
    }

    throw error;
  }
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: {
      email: input.email,
    },
    select: {
      ...publicUserSelect,
      passwordHash: true,
    },
  });

  if (!user) {
    throw new AuthError("Invalid email or password.", 401);
  }

  const passwordValid = await verifyPassword(
    user.passwordHash,
    input.password
  );

  if (!passwordValid) {
    throw new AuthError("Invalid email or password.", 401);
  }

  const { passwordHash, ...publicUser } = user;

  return publicUser;
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: publicUserSelect,
  });

  if (!user) {
    throw new AuthError("User not found.", 401);
  }

  return user;
}
