import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma"; // Aapka prisma instance
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  secret:process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // 1. Database mein Admin ko dhundo
        const admin = await prisma.admin.findUnique({
          where: { email: credentials.email as string },
        });

        if (!admin) return null;

        // 2. Password check karo (Bcrypt se compare)
        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          admin.password
        );

        if (!isPasswordCorrect) return null;

        return {
          id: admin.id,
          email: admin.email,
          username: admin.username,
        };
      },
    }),
  ],
  pages: {
    signIn: "/admin", // Hamara custom login page
  },
  session: {
    strategy: "jwt", // JWT based sessions
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = token.id as string;
      return session;
    },
  },
});