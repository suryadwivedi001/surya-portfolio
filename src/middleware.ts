import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth-config";

/** Middleware: protects /admin/* routes via Auth.js */
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/admin/:path*"],
};
