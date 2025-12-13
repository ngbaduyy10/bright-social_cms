import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { fetchApi } from "./utils/api";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const response = await fetchApi("/auth/admin/login", {
          method: "POST",
          body: {
            email: credentials?.email,
            password: credentials?.password,
          },
        });

        if (!response.success) {
          throw new Error("Login failed");
        }

        const { access_token, admin } = response.data;

        if (!admin) {
          throw new Error("Invalid credentials.")
        }

        return {
          id: admin.id,
          email: admin.email,
          name: admin.username,
          first_name: admin.first_name,
          last_name: admin.last_name,
          image: admin.image,
          access_token: access_token,
          role: admin.role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user: admin }) {
      if (admin) {
        token.id = admin.id
        token.first_name = admin.first_name
        token.last_name = admin.last_name
        token.role = admin.role
        token.access_token = admin.access_token
      }
      return token
    },
    session({ session, token }) {
      session.user.id = token.id as string
      session.user.first_name = token.first_name as string
      session.user.last_name = token.last_name as string
      session.user.role = token.role as string
      session.user.access_token = token.access_token as string
      return session
    },
  },
})