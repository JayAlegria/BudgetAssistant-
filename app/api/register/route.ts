import { auth } from "@/util/auth/firebase"
import { prisma } from "@/util/prisma/prisma"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json()
    const userCredentials = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(userCredentials.user, { displayName: name })
    const user = userCredentials.user
    
    return NextResponse.json({
      success: true,
      user: {
        id: user.uid,
        name: user.displayName,
        email: user.email,
      },
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 400 }
    )
  }
}
