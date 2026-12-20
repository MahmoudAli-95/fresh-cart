import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Fresh Cart",
      credentials: {
        email: {
          label: "User Email",
          placeholder: "example@domain.com",
          type: "email",
        },
        password: {
          label: "User Pasword",
          placeholder: "*******",
          type: "password",
        },
      },
      async authorize(credentials, req) {
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
            headers: {
              "Content-type": "application/json",
            },
          },
        );
        const data = await response.json();
        const decodedToken = jwtDecode<{ id: string }>(data.token);
        if (!response.ok) {
          return null;
        }
        return {
          id: decodedToken.id,
          name: data.user.name,
          email: data.user.email,
          accessToken: data.token,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.user = {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      }

      return token;
    },

    session({ token, session }) {
      if (token) {
        session.user = token.user;
      }
      return session;
    },
  },
  session: {
    maxAge: 60 * 60 * 24 * 7,
  },

  pages: {
    signIn: "/login",
  },
};
