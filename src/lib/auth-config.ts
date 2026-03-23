import type { NextAuthConfig } from "next-auth";

/**
 * Edge-compatible Auth.js config.
 * Providers are added in auth.ts (credentials provider uses bcrypt, which is not edge-compatible).
 */
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    /** Protect /admin routes — redirect unauthenticated users to /login */
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");

      if (isOnAdmin) return isLoggedIn; // false redirects to signIn page
      return true;
    },
  },
  providers: [],
};
