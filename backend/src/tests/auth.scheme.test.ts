
import { describe, it, expect } from "vitest";

import {
  registerSchema,
  loginSchema,
} from "../schemas/auth.schema.js";

describe("Registration validation", () => {
  const validInput = {
    firstName: "Test",
    lastName: "User",
    email: "test@careertrack.example",
    password: "CareerTrack-Test-2026!",
  };

  it("accepts valid registration data", () => {
    const result = registerSchema.safeParse(validInput);

    expect(result.success).toBe(true);
  });

  it("rejects an empty first name", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      firstName: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty last name", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      lastName: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid email addresses", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      email: "invalid-email",
    });

    expect(result.success).toBe(false);
  });

  it("rejects passwords shorter than 15 characters", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      password: "12345678901234",
    });

    expect(result.success).toBe(false);
  });

  it("rejects passwords longer than 128 characters", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      password: "a".repeat(129),
    });

    expect(result.success).toBe(false);
  });

  it("normalizes email addresses", () => {
    const result = registerSchema.parse({
      ...validInput,
      email: "  TEST@CAREERTRACK.EXAMPLE  ",
    });

    expect(result.email).toBe(
      "test@careertrack.example"
    );
  });

  it("trims first and last names", () => {
    const result = registerSchema.parse({
      ...validInput,
      firstName: "  Test  ",
      lastName: "  User  ",
    });

    expect(result.firstName).toBe("Test");
    expect(result.lastName).toBe("User");
  });

  it("rejects unexpected fields", () => {
    const result = registerSchema.safeParse({
      ...validInput,
      role: "ADMIN",
    });

    expect(result.success).toBe(false);
  });
});

describe("Login validation", () => {
  it("accepts valid login data", () => {
    const result = loginSchema.safeParse({
      email: "test@careertrack.example",
      password: "CareerTrack-Test-2026!",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    const result = loginSchema.safeParse({
      email: "invalid-email",
      password: "CareerTrack-Test-2026!",
    });

    expect(result.success).toBe(false);
  });

  it("rejects empty passwords", () => {
    const result = loginSchema.safeParse({
      email: "test@careertrack.example",
      password: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects missing credentials", () => {
    const result = loginSchema.safeParse({});

    expect(result.success).toBe(false);
  });

  it("rejects unexpected fields", () => {
    const result = loginSchema.safeParse({
      email: "test@careertrack.example",
      password: "CareerTrack-Test-2026!",
      isAdmin: true,
    });

    expect(result.success).toBe(false);
  });
});
