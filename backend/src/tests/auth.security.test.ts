
import { describe, it, expect, vi } from "vitest";
import request from "supertest";

import app from "../app.js";
import { env } from "../config/env.js";

import {
  loginUser,
  AuthError,
} from "../services/auth.service.js";

vi.mock("../services/auth.service.js", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("../services/auth.service.js")
    >();

  return {
    ...actual,
    loginUser: vi.fn(),
  };
});

describe("API security", () => {
  it("includes security headers", async () => {
    const response = await request(app).get("/");

    expect(response.headers["x-content-type-options"])
      .toBe("nosniff");

    expect(response.headers["x-frame-options"])
      .toBeDefined();
  });

  it("does not expose the Express framework header", async () => {
    const response = await request(app).get("/");

    expect(response.headers["x-powered-by"])
      .toBeUndefined();
  });

  it("allows the configured frontend origin", async () => {
    const response = await request(app)
      .get("/")
      .set("Origin", env.CLIENT_URL);

    expect(response.headers["access-control-allow-origin"])
      .toBe(env.CLIENT_URL);

    expect(response.headers["access-control-allow-credentials"])
      .toBe("true");
  });

  it("rejects malformed JSON requests", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .set("Origin", env.CLIENT_URL)
      .set("Content-Type", "application/json")
      .send('{"email":');

    expect(response.status).toBe(400);
    expect(response.body.message)
      .toBe("Invalid JSON request.");
  });

  it("rejects oversized request bodies", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .set("Origin", env.CLIENT_URL)
      .send({
        email: "test@careertrack.example",
        password: "a".repeat(20000),
      });

    expect(response.status).toBe(413);
  });

  it("blocks repeated login attempts after the rate limit", async () => {
    vi.mocked(loginUser).mockRejectedValue(
      new AuthError("Invalid email or password.", 401)
    );

    for (let attempt = 1; attempt <= 20; attempt++) {
      const response = await request(app)
        .post("/api/auth/login")
        .set("Origin", env.CLIENT_URL)
        .send({
          email: "test@careertrack.example",
          password: "IncorrectPassword123!",
        });

      expect(response.status).toBe(401);
    }

    const blockedResponse = await request(app)
      .post("/api/auth/login")
      .set("Origin", env.CLIENT_URL)
      .send({
        email: "test@careertrack.example",
        password: "IncorrectPassword123!",
      });

    expect(blockedResponse.status).toBe(429);

    expect(blockedResponse.body.message).toBe(
      "Too many authentication attempts. Please try again later."
    );

    expect(loginUser).toHaveBeenCalledTimes(20);
  });
});
