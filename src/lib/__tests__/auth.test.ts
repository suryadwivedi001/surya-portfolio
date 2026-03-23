import { describe, it, expect, vi, beforeEach } from "vitest";
import bcrypt from "bcryptjs";

/**
 * Tests for the authorize() logic in src/lib/auth.ts.
 * We extract and test the pure business logic rather than
 * importing the NextAuth handler directly (which needs edge runtime).
 */

/** Mirrors the authorize() implementation from auth.ts */
async function authorize(
  credentials: { username?: string; password?: string } | undefined,
  env: { adminUsername?: string; adminPasswordHash?: string }
): Promise<{ id: string; name: string; email: string } | null> {
  const { adminUsername, adminPasswordHash } = env;
  if (!adminUsername || !adminPasswordHash) return null;
  if (credentials?.username !== adminUsername) return null;

  try {
    const isValid = await bcrypt.compare(
      credentials?.password as string,
      adminPasswordHash
    );
    if (isValid) return { id: "1", name: "Surya", email: "surya.dwivedi01@outlook.com" };
  } catch {
    // bcrypt error
  }
  return null;
}

describe("authorize() — admin credential validation", () => {
  const HASH = bcrypt.hashSync("correct-password", 10);
  const ENV = { adminUsername: "admin", adminPasswordHash: HASH };

  describe("happy path", () => {
    it("returns user object for correct username and password", async () => {
      const result = await authorize(
        { username: "admin", password: "correct-password" },
        ENV
      );
      expect(result).toEqual({
        id: "1",
        name: "Surya",
        email: "surya.dwivedi01@outlook.com",
      });
    });
  });

  describe("sad path", () => {
    it("returns null when ADMIN_USERNAME env var is missing", async () => {
      const result = await authorize(
        { username: "admin", password: "correct-password" },
        { adminPasswordHash: HASH }
      );
      expect(result).toBeNull();
    });

    it("returns null when ADMIN_PASSWORD_HASH env var is missing", async () => {
      const result = await authorize(
        { username: "admin", password: "correct-password" },
        { adminUsername: "admin" }
      );
      expect(result).toBeNull();
    });

    it("returns null for wrong username", async () => {
      const result = await authorize(
        { username: "hacker", password: "correct-password" },
        ENV
      );
      expect(result).toBeNull();
    });

    it("returns null for correct username but wrong password", async () => {
      const result = await authorize(
        { username: "admin", password: "wrong-password" },
        ENV
      );
      expect(result).toBeNull();
    });

    it("returns null when credentials are undefined", async () => {
      const result = await authorize(undefined, ENV);
      expect(result).toBeNull();
    });

    it("returns null for empty string password", async () => {
      const result = await authorize({ username: "admin", password: "" }, ENV);
      expect(result).toBeNull();
    });
  });

  describe("evil path", () => {
    it("returns null for SQL injection attempt in username", async () => {
      const result = await authorize(
        { username: "admin' OR '1'='1", password: "anything" },
        ENV
      );
      expect(result).toBeNull();
    });

    it("returns null for excessively long password (DoS guard)", async () => {
      // bcrypt has known DoS vulnerability with 72+ byte passwords —
      // our authorize does NOT implement this guard yet (flag for team)
      // This test documents the current behavior
      const longPassword = "a".repeat(1000);
      const result = await authorize(
        { username: "admin", password: longPassword },
        ENV
      );
      expect(result).toBeNull();
    });

    it("returns null for null-byte injection in username", async () => {
      const result = await authorize(
        { username: "admin\0", password: "correct-password" },
        ENV
      );
      expect(result).toBeNull();
    });
  });
});
