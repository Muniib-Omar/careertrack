
import { describe, it, expect } from "vitest";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

import {
  createToken,
  verifyToken,
} from "../utils/token.js";

describe("JWT authentication", () => {
  const userId = "test-user-id";

  it("generates a valid JWT", () => {
    const token = createToken(userId);

    expect(typeof token).toBe("string");
    expect(token.split(".")).toHaveLength(3);
  });

  it("retrieves the correct user ID", () => {
    const token = createToken(userId);

    expect(verifyToken(token)).toBe(userId);
  });

  it("rejects malformed tokens", () => {
    expect(() => {
      verifyToken("invalid.fake.token");
    }).toThrow();
  });

  it("rejects tokens signed with a different secret", () => {
    const token = jwt.sign({}, "incorrect-test-secret", {
      algorithm: "HS256",
      subject: userId,
      issuer: "careertrack-api",
      audience: "careertrack-client",
      expiresIn: "1h",
    });

    expect(() => verifyToken(token)).toThrow();
  });

  it("rejects expired tokens", () => {
    const token = jwt.sign({}, env.JWT_SECRET, {
      algorithm: "HS256",
      subject: userId,
      issuer: "careertrack-api",
      audience: "careertrack-client",
      expiresIn: -1,
    });

    expect(() => verifyToken(token)).toThrow();
  });

  it("rejects tokens with an incorrect issuer", () => {
    const token = jwt.sign({}, env.JWT_SECRET, {
      algorithm: "HS256",
      subject: userId,
      issuer: "unauthorized-api",
      audience: "careertrack-client",
      expiresIn: "1h",
    });

    expect(() => verifyToken(token)).toThrow();
  });

  it("rejects tokens with an incorrect audience", () => {
    const token = jwt.sign({}, env.JWT_SECRET, {
      algorithm: "HS256",
      subject: userId,
      issuer: "careertrack-api",
      audience: "unauthorized-client",
      expiresIn: "1h",
    });

    expect(() => verifyToken(token)).toThrow();
  });
});
