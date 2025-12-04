import { prisma } from "@/util/prisma/prisma"
import { validateUser } from "@/util/validators/validateUser"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const paramsVal = await params

    const checkUser = await validateUser(paramsVal.id as string)
    if (!checkUser.ok) {
      return NextResponse.json({ success: false, message: checkUser.message }, { status: checkUser.status })
    }

    return NextResponse.json({
      success: true,
      data: checkUser.user,
    })
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}
