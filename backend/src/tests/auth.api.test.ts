
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from "vitest";

import request from "supertest";

import app from "../app.js";
import { env } from "../config/env.js";
import { createToken } from "../utils/token.js";

import {
  registerUser,
  loginUser,
  getUserById,
  AuthError,
} from "../services/auth.service.js";

vi.mock("../services/auth.service.js", async (importOriginal) => {
  const actual =
    await importOriginal<
      typeof import("../services/auth.service.js")
    >();

  return {
    ...actual,
    registerUser: vi.fn(),
    loginUser: vi.fn(),
    getUserById: vi.fn(),
  };
});

const testUser = {
  id: "test-user-id",
  email: "test@careertrack.example",
  firstName: "Test",
  lastName: "User",
  createdAt: new Date("2026-12-26T00:00:00Z"),
  updatedAt: new Date("2026-12-26T00:00:00Z"),
};

const registrationData = {
  firstName: "Test",
  lastName: "User",
  email: "test@careertrack.example",
  password: "CareerTrack-Test-2026!",
};

const loginData = {
  email: registrationData.email,
  password: registrationData.password,
};

describe("Authentication API", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("registers a user and sets a session cookie", async () => {
    vi.mocked(registerUser).mockResolvedValue(testUser);

    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", env.CLIENT_URL)
      .send(registrationData);

    expect(response.status).toBe(201);
    expect(response.body.user.email).toBe(testUser.email);
    expect(response.body.user).not.toHaveProperty("passwordHash");

    const cookies = response.headers["set-cookie"];

    expect(cookies).toBeDefined();
    expect(String(cookies)).toContain("careertrack_session=");
    expect(String(cookies)).toContain("HttpOnly");
    expect(String(cookies)).toContain("SameSite=Strict");
  });

  it("rejects invalid registration data", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", env.CLIENT_URL)
      .send({
        email: "invalid-email",
        password: "123",
      });

    expect(response.status).toBe(400);
    expect(registerUser).not.toHaveBeenCalled();
  });

  it("rejects duplicate email addresses", async () => {
    vi.mocked(registerUser).mockRejectedValue(
      new AuthError(
        "Unable to register with this email address.",
        409
      )
    );

    const response = await request(app)
      .post("/api/auth/register")
      .set("Origin", env.CLIENT_URL)
      .send(registrationData);

    expect(response.status).toBe(409);
  });

  it("logs in with valid credentials", async () => {
    vi.mocked(loginUser).mockResolvedValue(testUser);

    const response = await request(app)
      .post("/api/auth/login")
      .set("Origin", env.CLIENT_URL)
      .send(loginData);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Login successful.");
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  it("rejects incorrect credentials", async () => {
    vi.mocked(loginUser).mockRejectedValue(
      new AuthError("Invalid email or password.", 401)
    );

    const response = await request(app)
      .post("/api/auth/login")
      .set("Origin", env.CLIENT_URL)
      .send(loginData);

    expect(response.status).toBe(401);
  });

  it("rejects unauthenticated profile requests", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
    expect(getUserById).not.toHaveBeenCalled();
  });

  it("returns an authenticated user's profile", async () => {
    vi.mocked(getUserById).mockResolvedValue(testUser);

    const token = createToken(testUser.id);

    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", `careertrack_session=${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(testUser.id);
    expect(getUserById).toHaveBeenCalledWith(testUser.id);
  });

  it("rejects invalid authentication tokens", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Cookie", "careertrack_session=invalid.fake.token");

    expect(response.status).toBe(401);
  });

  it("clears the authentication cookie on logout", async () => {
    const response = await request(app)
      .post("/api/auth/logout")
      .set("Origin", env.CLIENT_URL);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Logout successful.");
    expect(String(response.headers["set-cookie"]))
      .toContain("careertrack_session=;");
  });

  it("rejects requests from unauthorized origins", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .set("Origin", "http://unauthorized.example")
      .send(loginData);

    expect(response.status).toBe(403);
    expect(loginUser).not.toHaveBeenCalled();
  });

  it("rejects requests without an origin", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send(loginData);

    expect(response.status).toBe(403);
    expect(loginUser).not.toHaveBeenCalled();
  });

  it("prevents caching of authentication responses", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.headers["cache-control"]).toBe("no-store");
  });

  it("returns 404 for unknown endpoints", async () => {
    const response = await request(app)
      .get("/api/nonexistent");

    expect(response.status).toBe(404);
  });
});
