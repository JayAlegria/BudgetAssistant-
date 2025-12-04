import { use } from "react"
import { prisma } from "../prisma/prisma"
import { isNotValidID } from "./validateId"

export async function validateUser(userId: string) {
  if (!userId || isNotValidID(userId)) {
    return { ok: false, message: "Invalid or missing user ID", status: 400 }
  }
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    return { ok: false, message: "User not found", status: 404 }
  }

  return { ok: true, user, status: 200 }
}
