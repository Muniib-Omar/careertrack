
import { describe, it, expect } from "vitest";

import {
  hashPassword,
  verifyPassword,
} from "../utils/password.js";

describe("Password security", () => {
  const password = "CareerTrack-Test-2026!";

  it("hashes passwords using Argon2id", async () => {
    const hash = await hashPassword(password);

    expect(hash).not.toBe(password);
    expect(hash.startsWith("$argon2id$")).toBe(true);
  });

  it("accepts the correct password", async () => {
    const hash = await hashPassword(password);

    const result = await verifyPassword(hash, password);

    expect(result).toBe(true);
  });

  it("rejects an incorrect password", async () => {
    const hash = await hashPassword(password);

    const result = await verifyPassword(
      hash,
      "IncorrectPassword123!"
    );

    expect(result).toBe(false);
  });

  it("generates unique hashes for identical passwords", async () => {
    const firstHash = await hashPassword(password);
    const secondHash = await hashPassword(password);

    expect(firstHash).not.toBe(secondHash);
  });
});
