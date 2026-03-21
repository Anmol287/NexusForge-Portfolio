import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/admin", // User agar logged in nahi hai toh yahan bhej do
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdminPanel = nextUrl.pathname.startsWith("/admin/dashboard") || 
                             nextUrl.pathname.startsWith("/admin/projects") ||
                             nextUrl.pathname.startsWith("/admin/skills");

      if (isOnAdminPanel) {
        if (isLoggedIn) return true;
        return false; // Redirect to login
      } else if (isLoggedIn && nextUrl.pathname === "/admin") {
        return Response.redirect(new URL("/admin/dashboard", nextUrl));
      }
      return true;
    },
  },
  providers: [], // Providers auth.ts mein rahenge
} satisfies NextAuthConfig;