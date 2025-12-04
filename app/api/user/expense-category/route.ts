import { prisma } from "@/util/prisma/prisma"
import { isNotValidID } from "@/util/validators/validateId"
import { validateUser } from "@/util/validators/validateUser"
import { ExpenseCatSchema } from "@/util/zodSchema"
import { NextRequest, NextResponse } from "next/server"
import { success } from "zod"

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    const parsedPayload = ExpenseCatSchema.safeParse(payload)

    const checkUser = await validateUser(payload.userId)
    if (!checkUser.ok) {
      return NextResponse.json({ success: false, message: checkUser.message }, { status: checkUser.status })
    }

    if (!parsedPayload.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation Failed",
          errors: parsedPayload.error.flatten(),
        },
        { status: 400 }
      )
    }

    const data = parsedPayload.data

    const account = await prisma.expenseCategory.create({ data })

    return NextResponse.json({ success: true, data: account })
  } catch (error) {
    console.error("Error creating category:", error)
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("userId")

  try {
    const checkUser = await validateUser(userId as string)
    if (!checkUser.ok) {
      return NextResponse.json({ success: false, message: checkUser.message }, { status: checkUser.status })
    }
    const accounts = await prisma.expenseCategory.findMany({
      where: { userId: userId as string },
    })

    return NextResponse.json({ success: true, data: accounts })
  } catch (error: any) {
    console.error("Internal Server Error", error)
    return NextResponse.json({ success: false, message: error.message }, { status: 500 })
  }
}
