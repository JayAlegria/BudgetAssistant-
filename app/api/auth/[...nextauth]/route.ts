import { auth } from "@/util/auth/firebase"
import { signInWithEmailAndPassword } from "firebase/auth"
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/util/prisma/prisma"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      id: "emailLogin",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const userCredentials = await signInWithEmailAndPassword(auth, credentials!.email, credentials!.password)
          const user = userCredentials.user
          if (user) {
            return {
              id: user.uid,
              email: user.email,
              name: user.displayName,
            }
          }
          return null
        } catch (error) {
          console.log("Auth error:", error)
          return null
        }
      },
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID!,
      clientSecret: process.env.GOOGLE_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: user?.email },
        })

        if (dbUser) {
          token.dbId = dbUser.id
        }
      }

      if (user) token.id = user.id
      return token
    },

    async session({ session, token }) {
      if (token && session.user) session.user.id = token.dbId as string
      return session
    },

    async signIn({ user, account }) {
      const existing = await prisma.user.findUnique({
        where: { email: user.email ?? "" },
      })

      if (!existing) {
        await prisma.user.create({
          data: {
            email: user.email ?? "",
            name: user.name ?? "No Name",
            provider: account?.provider ?? "",
            income: 0,
            expenses: 0,
          },
        })
      } else {
        await prisma.user.update({
          where: { email: user.email ?? "" },
          data: { provider: account?.provider ?? existing.provider ?? "firebase" },
        })
      }
      return true
    },
  },

  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: "/login" },
})

export { handler as GET, handler as POST }
