import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth-config";

/**
 * Auth.js v5 configuration with credentials provider.
 * Single admin user — username/password stored as env vars.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminUsername || !adminPasswordHash) return null;
        if (credentials?.username !== adminUsername) return null;

        try {
          const isValidPassword = await bcrypt.compare(
            credentials.password as string,
            adminPasswordHash
          );

          if (isValidPassword) {
            return { id: "1", name: "Surya", email: "surya.dwivedi01@outlook.com" };
          }
        } catch (err) {
          console.error("[auth] bcrypt error:", err);
        }

        return null;
      },
    }),
  ],
});
